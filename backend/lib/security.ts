import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

interface DeleteTokenPayload {
  recordId: string;
  emailDigest: string;
  nonce: string;
  exp: number;
}

// Signing key kept in server memory/env (never exposed to client)
const TOKEN_SECRET: Buffer = process.env.DELETE_TOKEN_SECRET
  ? crypto.createHash('sha256').update(process.env.DELETE_TOKEN_SECRET).digest()
  : crypto.randomBytes(32);

export const DELETE_TOKEN_TTL_MS = 5 * 60 * 1000;
const activeDeleteNonces = new Map<string, number>();

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized.length === 0 || normalized.length > 254) return null;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(normalized)) return null;
  return normalized;
}

export function hashWithSalt(salt: string, normalizedEmail: string): string {
  return crypto
    .createHmac('sha256', salt)
    .update(normalizedEmail)
    .digest('hex');
}

export function digestEmail(normalizedEmail: string): string {
  return crypto.createHash('sha256').update(normalizedEmail).digest('hex');
}

export function safeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length % 2 !== 0) return false;
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function cleanupExpiredNonces(): void {
  const now = Date.now();
  for (const [nonce, expiresAt] of activeDeleteNonces.entries()) {
    if (expiresAt <= now) {
      activeDeleteNonces.delete(nonce);
    }
  }
}

export function createDeleteToken(
  recordId: string,
  normalizedEmail: string
): string {
  cleanupExpiredNonces();
  const nonce = crypto.randomBytes(16).toString('hex');
  const exp = Date.now() + DELETE_TOKEN_TTL_MS;
  const payload: DeleteTokenPayload = {
    recordId,
    emailDigest: digestEmail(normalizedEmail),
    nonce,
    exp,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  activeDeleteNonces.set(nonce, exp);
  return `${encodedPayload}.${signature}`;
}

export function verifyAndConsumeDeleteToken(
  token: string,
  normalizedEmail: string,
  expectedRecordId: string
): boolean {
  cleanupExpiredNonces();
  if (typeof token !== 'string' || token.length > 512) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, providedSig] = parts;

  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const sigA = Buffer.from(providedSig, 'utf8');
  const sigB = Buffer.from(expectedSig, 'utf8');
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return false;
  }

  let payload: DeleteTokenPayload;
  try {
    payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as DeleteTokenPayload;
  } catch {
    return false;
  }

  if (
    typeof payload.recordId !== 'string' ||
    typeof payload.emailDigest !== 'string' ||
    typeof payload.nonce !== 'string' ||
    typeof payload.exp !== 'number'
  ) {
    return false;
  }

  if (payload.exp <= Date.now()) {
    activeDeleteNonces.delete(payload.nonce);
    return false;
  }

  const storedExp = activeDeleteNonces.get(payload.nonce);
  if (!storedExp || storedExp <= Date.now()) {
    return false;
  }

  if (payload.recordId !== expectedRecordId) {
    return false;
  }

  if (!safeEqualHex(payload.emailDigest, digestEmail(normalizedEmail))) {
    return false;
  }

  // Single-use token: consume immediately upon verification
  activeDeleteNonces.delete(payload.nonce);
  return true;
}

export function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (buckets.get(ip) ?? []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      res.status(429).json({
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
      return;
    }

    recent.push(now);
    buckets.set(ip, recent);

    if (buckets.size > 5000) {
      for (const [key, timestamps] of buckets.entries()) {
        if (timestamps.every((ts) => now - ts >= windowMs)) {
          buckets.delete(key);
        }
      }
    }

    next();
  };
}

export function requireSafeApiRequest(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (req.get('X-Requested-With') !== 'XMLHttpRequest') {
    res.status(403).json({ error: 'Invalid request header.' });
    return;
  }

  const origin = req.get('Origin');
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const expectedHost = req.get('X-Forwarded-Host') || req.get('Host');
      if (expectedHost && originHost !== expectedHost) {
        res.status(403).json({ error: 'Cross-origin request rejected.' });
        return;
      }
    } catch {
      res.status(403).json({ error: 'Invalid origin header.' });
      return;
    }
  }

  next();
}
