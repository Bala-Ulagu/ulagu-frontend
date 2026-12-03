import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { ensureAuthTables, pool } from '../db/postgres.ts';

export type UserRole = 'user' | 'admin';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

interface TokenPayload {
  sub: string;
  email: string;
  role: UserRole;
  jti?: string;
}

const ACCESS_SECRET =
  process.env.JWT_ACCESS_SECRET || 'ulagu-dev-access-secret-change-in-prod';
const REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET || 'ulagu-dev-refresh-secret-change-in-prod';

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = '7d';
export const REFRESH_TOKEN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export class AuthError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, originalHex] = storedHash.split(':');
  if (!salt || !originalHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function signAccessToken(user: {
  id: string;
  email: string;
  role: UserRole;
}): string {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    ACCESS_SECRET,
    { expiresIn: ACCESS_TOKEN_TTL }
  );
}

export function verifyAccessToken(token: string): TokenPayload {
  try {
    return jwt.verify(token, ACCESS_SECRET) as TokenPayload;
  } catch {
    throw new AuthError(401, 'Invalid or expired access token.');
  }
}

function signRefreshToken(user: {
  id: string;
  email: string;
  role: UserRole;
}): string {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      jti: crypto.randomUUID(),
    },
    REFRESH_SECRET,
    { expiresIn: REFRESH_TOKEN_TTL }
  );
}

function mapUserRow(row: {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  created_at: Date | string;
}): PublicUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<PublicUser> {
  await ensureAuthTables();
  const existing = await pool.query<{ id: string }>(
    'SELECT id FROM users WHERE email = $1 LIMIT 1',
    [input.email]
  );

  if (existing.rows.length > 0) {
    throw new AuthError(409, 'An account with this email already exists.');
  }

  const id = crypto.randomUUID();
  const passwordHash = hashPassword(input.password);

  const result = await pool.query<{
    id: string;
    name: string;
    email: string;
    role: UserRole;
    created_at: Date;
  }>(
    `INSERT INTO users (id, name, email, password_hash, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, role, created_at`,
    [id, input.name, input.email, passwordHash, input.role]
  );

  return mapUserRow(result.rows[0]);
}

export async function loginUser(input: {
  email: string;
  password: string;
}): Promise<{
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}> {
  await ensureAuthTables();
  const result = await pool.query<{
    id: string;
    name: string;
    email: string;
    password_hash: string;
    role: UserRole;
    created_at: Date;
  }>(
    'SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = $1 LIMIT 1',
    [input.email]
  );

  const row = result.rows[0];
  if (!row || !verifyPassword(input.password, row.password_hash)) {
    throw new AuthError(401, 'Invalid email address or password.');
  }

  const user = mapUserRow(row);
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_MAX_AGE_MS);

  await pool.query(
    `INSERT INTO refresh_tokens (id, user_id, token_hash, expires_at)
     VALUES ($1, $2, $3, $4)`,
    [crypto.randomUUID(), user.id, hashToken(refreshToken), expiresAt]
  );

  return { user, accessToken, refreshToken };
}

export async function refreshSession(rawRefreshToken: string): Promise<{
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}> {
  let payload: TokenPayload;
  try {
    payload = jwt.verify(rawRefreshToken, REFRESH_SECRET) as TokenPayload;
  } catch {
    throw new AuthError(401, 'Invalid or expired refresh token.');
  }

  const tokenHash = hashToken(rawRefreshToken);
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const tokenRes = await client.query<{
      id: string;
      user_id: string;
      revoked: boolean;
      expires_at: Date;
    }>(
      `SELECT id, user_id, revoked, expires_at
       FROM refresh_tokens
       WHERE token_hash = $1
       LIMIT 1`,
      [tokenHash]
    );

    const tokenRow = tokenRes.rows[0];
    if (
      !tokenRow ||
      tokenRow.revoked ||
      new Date(tokenRow.expires_at).getTime() <= Date.now()
    ) {
      await client.query('ROLLBACK');
      throw new AuthError(401, 'Refresh token is revoked or expired.');
    }

    await client.query(
      'UPDATE refresh_tokens SET revoked = TRUE WHERE id = $1',
      [tokenRow.id]
    );

    const userRes = await client.query<{
      id: string;
      name: string;
      email: string;
      role: UserRole;
      created_at: Date;
    }>(
      'SELECT id, name, email, role, created_at FROM users WHERE id = $1 LIMIT 1',
      [payload.sub]
    );

    const userRow = userRes.rows[0];
    if (!userRow) {
      await client.query('ROLLBACK');
      throw new AuthError(401, 'User account no longer exists.');
    }

    const user = mapUserRow(userRow);
    const accessToken = signAccessToken(user);
    const nextRefreshToken = signRefreshToken(user);
    const nextExpiresAt = new Date(Date.now() + REFRESH_TOKEN_MAX_AGE_MS);

    await client.query(
      `INSERT INTO refresh_tokens (id, user_id, token_hash, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [crypto.randomUUID(), user.id, hashToken(nextRefreshToken), nextExpiresAt]
    );

    await client.query('COMMIT');
    return { user, accessToken, refreshToken: nextRefreshToken };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function logoutUser(rawRefreshToken: string): Promise<void> {
  if (!rawRefreshToken) return;
  await pool.query(
    'UPDATE refresh_tokens SET revoked = TRUE WHERE token_hash = $1',
    [hashToken(rawRefreshToken)]
  );
}

export async function getUserById(userId: string): Promise<PublicUser | null> {
  const result = await pool.query<{
    id: string;
    name: string;
    email: string;
    role: UserRole;
    created_at: Date;
  }>(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1 LIMIT 1',
    [userId]
  );

  return result.rows[0] ? mapUserRow(result.rows[0]) : null;
}

export async function getAdminStats(): Promise<{
  totalUsers: number;
  adminCount: number;
  userCount: number;
}> {
  const result = await pool.query<{
    total: string;
    admins: string;
    users: string;
  }>(`
    SELECT
      COUNT(*)::text AS total,
      COUNT(*) FILTER (WHERE role = 'admin')::text AS admins,
      COUNT(*) FILTER (WHERE role = 'user')::text AS users
    FROM users
  `);

  const row = result.rows[0];
  return {
    totalUsers: Number(row?.total || 0),
    adminCount: Number(row?.admins || 0),
    userCount: Number(row?.users || 0),
  };
}
