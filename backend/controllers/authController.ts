import type { Request, Response } from 'express';
import { normalizeEmail } from '../lib/security.ts';
import type { AuthenticatedRequest } from '../middleware/authMiddleware.ts';
import {
  AuthError,
  getAdminStats,
  getUserById,
  loginUser,
  logoutUser,
  REFRESH_TOKEN_MAX_AGE_MS,
  refreshSession,
  registerUser,
} from '../services/authService.ts';

const REFRESH_COOKIE_NAME = 'ulagu_refresh_token';

function parseCookie(req: Request, name: string): string {
  const header = req.headers.cookie;
  if (!header) return '';
  const pairs = header.split(';');
  for (const pair of pairs) {
    const [k, ...rest] = pair.trim().split('=');
    if (k === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return '';
}

function setRefreshCookie(res: Response, refreshToken: string): void {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: REFRESH_TOKEN_MAX_AGE_MS,
    path: '/api/auth',
  });
}

function clearRefreshCookie(res: Response): void {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
  });
}

function handleControllerError(res: Response, err: unknown, fallback: string): void {
  if (err instanceof AuthError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  const pgCode = (err as { code?: string })?.code;
  if (pgCode === 'ECONNREFUSED') {
    res.status(503).json({
      error:
        'Cannot connect to PostgreSQL on port 5432. Please start the postgresql-x64-18 service.',
    });
    return;
  }
  if (pgCode === '28P01') {
    res.status(503).json({
      error:
        'PostgreSQL password authentication failed. Update the password in ulagu_main/.env DATABASE_URL.',
    });
    return;
  }
  if (pgCode === '3D000') {
    res.status(503).json({
      error:
        'PostgreSQL database "ulagu" does not exist yet. Run: CREATE DATABASE ulagu;',
    });
    return;
  }
  console.error(fallback, err);
  res.status(500).json({ error: fallback });
}

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as Record<string, unknown>;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === 'string' ? body.password : '';

    if (name.length < 2 || name.length > 80) {
      res.status(400).json({ error: 'Name must be between 2 and 80 characters.' });
      return;
    }

    if (!email) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (password.length < 6 || password.length > 128) {
      res
        .status(400)
        .json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    const user = await registerUser({ name, email, password, role: 'user' });
    res.status(201).json({ user });
  } catch (err) {
    handleControllerError(res, err, 'Unable to register account.');
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as Record<string, unknown>;
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!email || !password) {
      res
        .status(400)
        .json({ error: 'Email address and password are required.' });
      return;
    }

    const session = await loginUser({ email, password });
    setRefreshCookie(res, session.refreshToken);

    res.status(200).json({
      user: session.user,
      role: session.user.role,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
    });
  } catch (err) {
    handleControllerError(res, err, 'Unable to sign in.');
  }
}

export async function refresh(req: Request, res: Response): Promise<void> {
  try {
    const cookieToken = parseCookie(req, REFRESH_COOKIE_NAME);
    const bodyToken =
      typeof (req.body as Record<string, unknown>)?.refreshToken === 'string'
        ? ((req.body as Record<string, unknown>).refreshToken as string)
        : '';
    const token = cookieToken || bodyToken;

    if (!token) {
      res.status(401).json({ error: 'Refresh token is missing.' });
      return;
    }

    const session = await refreshSession(token);
    setRefreshCookie(res, session.refreshToken);

    res.status(200).json({
      user: session.user,
      role: session.user.role,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
    });
  } catch (err) {
    clearRefreshCookie(res);
    handleControllerError(res, err, 'Unable to refresh session.');
  }
}

export async function logout(req: Request, res: Response): Promise<void> {
  try {
    const cookieToken = parseCookie(req, REFRESH_COOKIE_NAME);
    if (cookieToken) {
      await logoutUser(cookieToken);
    }
    clearRefreshCookie(res);
    res.status(200).json({ ok: true });
  } catch (err) {
    handleControllerError(res, err, 'Unable to log out.');
  }
}

export async function me(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const user = await getUserById(req.user.id);
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.status(200).json({ user });
  } catch (err) {
    handleControllerError(res, err, 'Unable to load profile.');
  }
}

export async function adminOverview(
  _req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const stats = await getAdminStats();
    res.status(200).json({ stats });
  } catch (err) {
    handleControllerError(res, err, 'Unable to load admin overview.');
  }
}
