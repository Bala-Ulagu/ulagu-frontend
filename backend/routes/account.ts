import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import {
  createDeleteToken,
  createRateLimiter,
  DELETE_TOKEN_TTL_MS,
  hashWithSalt,
  normalizeEmail,
  requireSafeApiRequest,
  verifyAndConsumeDeleteToken,
} from '../lib/security.ts';
import {
  enqueueWrite,
  findMatchingRecordIndex,
  readRecords,
  writeRecords,
} from '../lib/store.ts';

export const accountRouter = Router();

const waitlistLimiter = createRateLimiter(12, 10 * 60 * 1000);
const checkLimiter = createRateLimiter(15, 5 * 60 * 1000);
const deleteLimiter = createRateLimiter(10, 5 * 60 * 1000);

accountRouter.post(
  '/waitlist',
  requireSafeApiRequest,
  waitlistLimiter,
  async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (body?.consent !== true) {
        res.status(400).json({ error: 'Consent is required.' });
        return;
      }

      const normalizedEmail = normalizeEmail(body?.email);
      if (!normalizedEmail) {
        res.status(400).json({ error: 'Valid email address is required.' });
        return;
      }

      const language: 'en' | 'ta' = body?.language === 'ta' ? 'ta' : 'en';

      await enqueueWrite(async () => {
        const records = await readRecords();
        const existingIdx = findMatchingRecordIndex(records, normalizedEmail);

        if (existingIdx >= 0) {
          records[existingIdx].language = language;
        } else {
          const salt = crypto.randomBytes(16).toString('hex');
          records.push({
            id: crypto.randomUUID(),
            salt,
            emailHash: hashWithSalt(salt, normalizedEmail),
            language,
            createdAt: new Date().toISOString(),
          });
        }

        await writeRecords(records);
      });

      res.status(201).json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Unable to save waitlist request.' });
    }
  }
);

accountRouter.post(
  '/account/check',
  requireSafeApiRequest,
  checkLimiter,
  async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const normalizedEmail = normalizeEmail(body?.email);

      if (!normalizedEmail) {
        res.status(400).json({ error: 'Please enter a valid email ID.' });
        return;
      }

      const records = await readRecords();
      const idx = findMatchingRecordIndex(records, normalizedEmail);

      if (idx === -1) {
        res.status(200).json({ exists: false });
        return;
      }

      const deleteToken = createDeleteToken(records[idx].id, normalizedEmail);
      res.status(200).json({
        exists: true,
        deleteToken,
        expiresInSeconds: DELETE_TOKEN_TTL_MS / 1000,
      });
    } catch {
      res.status(500).json({ error: 'Unable to verify ID right now.' });
    }
  }
);

accountRouter.post(
  '/account/delete',
  requireSafeApiRequest,
  deleteLimiter,
  async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const normalizedEmail = normalizeEmail(body?.email);
      const deleteToken =
        typeof body?.deleteToken === 'string' ? body.deleteToken : '';

      if (!normalizedEmail || !deleteToken) {
        res.status(400).json({ error: 'Missing required verification data.' });
        return;
      }

      let outcome: 'deleted' | 'not_found' | 'invalid_token' = 'not_found';

      await enqueueWrite(async () => {
        const records = await readRecords();
        const idx = findMatchingRecordIndex(records, normalizedEmail);
        if (idx === -1) {
          outcome = 'not_found';
          return;
        }

        const isValidToken = verifyAndConsumeDeleteToken(
          deleteToken,
          normalizedEmail,
          records[idx].id
        );
        if (!isValidToken) {
          outcome = 'invalid_token';
          return;
        }

        records.splice(idx, 1);
        await writeRecords(records);
        outcome = 'deleted';
      });

      if (outcome === 'not_found') {
        res.status(404).json({ error: 'This ID does not exist in our records.' });
        return;
      }

      if (outcome === 'invalid_token') {
        res.status(403).json({
          error: 'Verification expired or invalid. Please check your ID again.',
        });
        return;
      }

      res.status(200).json({ deleted: true });
    } catch {
      res.status(500).json({ error: 'Unable to delete ID right now.' });
    }
  }
);
