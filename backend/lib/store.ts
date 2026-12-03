import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { hashWithSalt, safeEqualHex } from './security.ts';

export interface StoredRecord {
  id: string;
  salt: string;
  emailHash: string;
  language: 'en' | 'ta';
  createdAt: string;
}

// Confinement boundary for runtime waitlist store
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.resolve(DATA_DIR, 'waitlist-store.json');
if (!STORE_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store file path outside data directory.');
}

let writeQueue: Promise<void> = Promise.resolve();

export function enqueueWrite(task: () => Promise<void>): Promise<void> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => undefined);
  return next;
}

export async function readRecords(): Promise<StoredRecord[]> {
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredRecord =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.salt === 'string' &&
        typeof item.emailHash === 'string' &&
        (item.language === 'en' || item.language === 'ta') &&
        typeof item.createdAt === 'string'
    );
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') return [];
    throw error;
  }
}

export async function writeRecords(records: StoredRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = path.resolve(
    DATA_DIR,
    `.waitlist-${crypto.randomBytes(6).toString('hex')}.tmp`
  );
  if (!tempFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp file path.');
  }
  await fs.writeFile(tempFile, JSON.stringify(records, null, 2), {
    encoding: 'utf8',
    mode: 0o600,
  });
  await fs.rename(tempFile, STORE_FILE);
}

export function findMatchingRecordIndex(
  records: StoredRecord[],
  normalizedEmail: string
): number {
  let matchedIndex = -1;
  for (let i = 0; i < records.length; i++) {
    const candidateHash = hashWithSalt(records[i].salt, normalizedEmail);
    if (safeEqualHex(candidateHash, records[i].emailHash)) {
      matchedIndex = i;
    }
  }
  return matchedIndex;
}
