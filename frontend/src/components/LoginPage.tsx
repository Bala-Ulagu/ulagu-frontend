import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flag,
  Globe,
  LayoutGrid,
  Lock,
  LogOut,
  Mail,
  Moon,
  RefreshCw,
  Scale,
  Shield,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import {
  Language,
  LocaleMessages,
  PageRoute,
  ThemeMode,
} from '../i18n/messages';

export type UserRole = 'user' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
}

interface AdminStats {
  totalUsers: number;
  adminCount: number;
  userCount: number;
}

interface LoginPageProps {
  initialMode: 'login' | 'register';
  language: Language;
  theme: ThemeMode;
  t: LocaleMessages;
  session: AuthSession | null;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onAuthSuccess: (session: AuthSession) => void;
  onRegistered: () => void;
  onSignOut: () => Promise<void>;
}

export function LoginPage({
  initialMode,
  language,
  theme,
  t,
  session,
  onLanguageChange,
  onThemeChange,
  onNavigate,
  onAuthSuccess,
  onRegistered,
  onSignOut,
}: LoginPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);

  const isLight = theme === 'light';
  const lp = t.loginPage;

  useEffect(() => {
    setMode(initialMode);
    setErrorMessage(null);
    setInfoMessage(null);
  }, [initialMode]);

  useEffect(() => {
    if (!session || session.user.role !== 'admin') {
      setAdminStats(null);
      return;
    }

    let cancelled = false;
    fetch('/api/auth/admin/stats', {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stats?: AdminStats } | null) => {
        if (!cancelled && data?.stats) {
          setAdminStats(data.stats);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [session]);

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setErrorMessage(null);
    setInfoMessage(null);
    onNavigate(nextMode);
  };

  const handleRegisterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!trimmedEmail || !password) {
      setErrorMessage('Please enter your email address and password.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to create account.');
        return;
      }

      onRegistered();
      setPassword('');
      setMode('login');
      onNavigate('login');
      setInfoMessage('Account created! Please sign in with your credentials.');
    } catch {
      setErrorMessage('Network error while creating account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        user?: AuthUser;
        accessToken?: string;
        error?: string;
      };

      if (!response.ok || !data.user || !data.accessToken) {
        setErrorMessage(data.error || 'Invalid email address or password.');
        return;
      }

      onRegistered();
      onAuthSuccess({
        user: data.user,
        accessToken: data.accessToken,
      });
      setPassword('');
    } catch {
      setErrorMessage('Network error while signing in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRefreshToken = async () => {
    setIsRefreshing(true);
    setErrorMessage(null);
    setInfoMessage(null);

    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
      });

      const data = (await response.json().catch(() => ({}))) as {
        user?: AuthUser;
        accessToken?: string;
        error?: string;
      };

      if (!response.ok || !data.user || !data.accessToken) {
        setErrorMessage(data.error || 'Session expired. Please sign in again.');
        return;
      }

      onAuthSuccess({
        user: data.user,
        accessToken: data.accessToken,
      });
      setInfoMessage('Access token & refresh token rotated successfully.');
    } catch {
      setErrorMessage('Unable to refresh token.');
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div
      className={`relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-6 lg:px-10 ${
        isLight
          ? 'bg-gradient-to-br from-[#c3e4fa] via-[#dff1fc] to-[#9fd3f6]'
          : 'bg-gradient-to-br from-[#050d18] via-[#07111f] to-[#0a1a2e]'
      }`}
    >
      {/* Ambient outer background orbs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl ${
          isLight ? 'bg-[#f4cba8]/65' : 'bg-[#e5863a]/15'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] rounded-full blur-3xl ${
          isLight ? 'bg-[#8ecaf2]/60' : 'bg-[#5db0e6]/15'
        }`}
      />

      {/* Main Split Card */}
      <div
        className={`relative z-10 grid w-full max-w-[1040px] overflow-hidden rounded-[1.75rem] shadow-2xl transition-colors duration-300 lg:grid-cols-2 ${
          isLight
            ? 'border border-white/70 shadow-[0_24px_70px_rgba(14,36,57,0.16)]'
            : 'border border-[rgb(178_213_241_/_0.16)] shadow-[0_24px_70px_rgba(0,0,0,0.55)]'
        }`}
      >
        {/* Left Panel: Brand & Visual Showcase */}
        <section
          className={`relative flex flex-col justify-between overflow-hidden p-7 sm:p-9 ${
            isLight
              ? 'bg-gradient-to-br from-[#a8daf8] via-[#89caf2] to-[#6cb8eb] text-[#0e2439]'
              : 'bg-gradient-to-br from-[#0c2138] via-[#0a1b2e] to-[#081525] text-[#e8f2fb]'
          }`}
        >
          {/* Checkered Grid Overlay */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isLight ? 'login-checker-light' : 'login-checker-dark'
            }`}
          />

          {/* Top Bar: Logo + EN/TA + Theme Switcher */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex cursor-pointer items-center gap-2.5 border-0 bg-transparent p-0 text-left"
              title={lp.backToLanding}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${
                  isLight
                    ? 'bg-gradient-to-br from-[#2d8fe0] to-[#5db0e6] text-white'
                    : 'bg-gradient-to-br from-[#5db0e6] to-[#1e82c8] text-[#07111f]'
                }`}
              >
                <Globe className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-extrabold tracking-[0.22em] uppercase">
                ULAGU
              </span>
            </button>

            <div className="flex items-center gap-2">
              <div
                className={`flex items-center rounded-full p-0.5 backdrop-blur-md ${
                  isLight
                    ? 'border border-white/60 bg-white/35'
                    : 'border border-[rgb(178_213_241_/_0.2)] bg-[#07111f]/40'
                }`}
                role="group"
                aria-label={t.languageSelector}
              >
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  aria-pressed={language === 'en'}
                  className={`cursor-pointer rounded-full border-0 px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    language === 'en'
                      ? isLight
                        ? 'bg-white text-[#0e2439] shadow-xs'
                        : 'bg-[#e8f2fb] text-[#07111f]'
                      : 'bg-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('ta')}
                  aria-pressed={language === 'ta'}
                  className={`tamil cursor-pointer rounded-full border-0 px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    language === 'ta'
                      ? isLight
                        ? 'bg-white text-[#0e2439] shadow-xs'
                        : 'bg-[#e8f2fb] text-[#07111f]'
                      : 'bg-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  தமிழ்
                </button>
              </div>

              <div
                className={`flex items-center rounded-full p-0.5 backdrop-blur-md ${
                  isLight
                    ? 'border border-white/60 bg-white/35'
                    : 'border border-[rgb(178_213_241_/_0.2)] bg-[#07111f]/40'
                }`}
                role="group"
                aria-label={t.themeSwitchLabel}
              >
                <button
                  type="button"
                  onClick={() => onThemeChange('light')}
                  aria-pressed={theme === 'light'}
                  aria-label={t.lightTheme}
                  title={t.lightTheme}
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${
                    theme === 'light'
                      ? 'bg-[#e5863a] text-white shadow-xs'
                      : 'bg-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onThemeChange('dark')}
                  aria-pressed={theme === 'dark'}
                  aria-label={t.darkTheme}
                  title={t.darkTheme}
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#5db0e6] text-[#07111f] shadow-xs'
                      : 'bg-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Hero Copy */}
          <div className="relative z-10 my-8 text-center">
            <p
              className={`mb-3 text-[10px] font-bold tracking-[0.2em] uppercase ${
                isLight ? 'text-[#1c4263]' : 'text-[#9db4c6]'
              }`}
            >
              {lp.eyebrowLeft}
            </p>
            <h1
              className={`mx-auto max-w-[18ch] font-extrabold tracking-tight ${
                language === 'ta'
                  ? 'text-[1.65rem] leading-[1.28] sm:text-[2rem]'
                  : 'text-[2rem] leading-[1.12] sm:text-[2.35rem]'
              }`}
            >
              <span className="block">{lp.heroLine1}</span>
              <span className="block">{lp.heroLine2}</span>
            </h1>
            <p
              className={`mx-auto mt-3.5 max-w-[34ch] text-xs leading-relaxed sm:text-sm ${
                isLight ? 'text-[#1d3e5a]' : 'text-[#9db4c6]'
              }`}
            >
              {lp.heroSubtitle}
            </p>
          </div>

          {/* Floating Cards Illustration */}
          <div className="relative z-10 mx-auto my-2 flex h-[14.5rem] w-full max-w-[23rem] items-center justify-center">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-[1.5rem] backdrop-blur-md transition-transform duration-300 hover:scale-105 ${
                isLight
                  ? 'border border-white/70 bg-white/35 shadow-[0_14px_35px_rgba(14,36,57,0.12)]'
                  : 'border border-[rgb(178_213_241_/_0.25)] bg-[#10263e]/70 shadow-[0_14px_35px_rgba(0,0,0,0.35)]'
              }`}
            >
              <Scale
                className={`h-12 w-12 ${
                  isLight ? 'text-[#0e2439]' : 'text-[#5db0e6]'
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <div
              className={`absolute top-1 left-0 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 backdrop-blur-md ${
                isLight
                  ? 'border border-white/80 bg-white/85 text-[#0e2439] shadow-lg'
                  : 'border border-[rgb(178_213_241_/_0.2)] bg-[#0f243b]/90 text-[#e8f2fb] shadow-lg'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isLight
                    ? 'bg-[#f6ede5] text-[#c7712b]'
                    : 'bg-[#e5863a]/20 text-[#e5863a]'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="text-left leading-tight">
                <p className="m-0 text-[11px] font-bold">{lp.cardRightsTitle}</p>
                <p
                  className={`m-0 mt-0.5 text-[10px] ${
                    isLight ? 'text-[#526c84]' : 'text-[#9db4c6]'
                  }`}
                >
                  {lp.cardRightsSub}
                </p>
              </div>
            </div>

            <div
              className={`absolute top-1/2 right-0 flex -translate-y-1/2 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 backdrop-blur-md ${
                isLight
                  ? 'border border-white/80 bg-white/85 text-[#0e2439] shadow-lg'
                  : 'border border-[rgb(178_213_241_/_0.2)] bg-[#0f243b]/90 text-[#e8f2fb] shadow-lg'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isLight
                    ? 'bg-[#e8f3fc] text-[#2878b5]'
                    : 'bg-[#5db0e6]/20 text-[#5db0e6]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="text-left leading-tight">
                <p className="m-0 text-[11px] font-bold">
                  {lp.cardSituationsTitle}
                </p>
                <p
                  className={`m-0 mt-0.5 text-[10px] ${
                    isLight ? 'text-[#526c84]' : 'text-[#9db4c6]'
                  }`}
                >
                  {lp.cardSituationsSub}
                </p>
              </div>
            </div>

            <div
              className={`absolute bottom-1 left-3 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 backdrop-blur-md ${
                isLight
                  ? 'border border-white/80 bg-white/85 text-[#0e2439] shadow-lg'
                  : 'border border-[rgb(178_213_241_/_0.2)] bg-[#0f243b]/90 text-[#e8f2fb] shadow-lg'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isLight
                    ? 'bg-[#f6ede5] text-[#c7712b]'
                    : 'bg-[#e5863a]/20 text-[#e5863a]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="text-left leading-tight">
                <p className="m-0 text-[11px] font-bold">{lp.cardLearnTitle}</p>
                <p
                  className={`m-0 mt-0.5 text-[10px] ${
                    isLight ? 'text-[#526c84]' : 'text-[#9db4c6]'
                  }`}
                >
                  {lp.cardLearnSub}
                </p>
              </div>
            </div>
          </div>

          <p
            className={`relative z-10 mt-6 mb-0 text-center text-[10px] font-semibold tracking-[0.12em] uppercase ${
              isLight ? 'text-[#1c4263]/80' : 'text-[#9db4c6]/70'
            }`}
          >
            {lp.copyright}
          </p>
        </section>

        {/* Right Panel: Register / Sign In / Role-Based Authenticated View */}
        <section
          className={`flex flex-col justify-center p-8 sm:p-11 ${
            isLight
              ? 'bg-[#e7dfd7] text-[#0e2439]'
              : 'bg-[#0f1f33] text-[#e8f2fb]'
          }`}
        >
          {session ? (
            <div className="mx-auto w-full max-w-[23rem] text-center">
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                  session.user.role === 'admin'
                    ? 'bg-[#e5863a]/20 text-[#c76c21]'
                    : isLight
                      ? 'bg-[#5db0e6]/25 text-[#125688]'
                      : 'bg-[#5db0e6]/15 text-[#5db0e6]'
                }`}
              >
                {session.user.role === 'admin' ? (
                  <Shield className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5863a]/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#c76c21]">
                {session.user.role === 'admin' ? 'ADMIN ACCOUNT' : 'USER ACCOUNT'}
              </span>

              <h2 className="mt-3 mb-0 text-2xl font-extrabold">
                Welcome, {session.user.name}
              </h2>
              <p
                className={`mt-1.5 text-xs ${
                  isLight ? 'text-[#4d5f70]' : 'text-[#9db4c6]'
                }`}
              >
                {session.user.role === 'admin'
                  ? 'You have administrator access to platform metrics and user management.'
                  : 'You are signed in as a learner with access to guides and quizzes.'}
              </p>

              <div
                className={`mt-5 space-y-2 rounded-2xl p-4 text-left text-xs ${
                  isLight
                    ? 'border border-[#0e2439]/10 bg-white/75'
                    : 'border border-[rgb(178_213_241_/_0.16)] bg-[#07111f]/60'
                }`}
              >
                <div className="flex justify-between gap-2">
                  <span className="opacity-70">Email</span>
                  <span className="font-semibold">{session.user.email}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="opacity-70">Role</span>
                  <span className="font-semibold uppercase">
                    {session.user.role}
                  </span>
                </div>
                {session.user.role === 'admin' && adminStats && (
                  <>
                    <div className="my-2 border-t border-current/10" />
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">Total Registered Users</span>
                      <span className="font-bold">{adminStats.totalUsers}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">Admins / Normal Users</span>
                      <span className="font-bold">
                        {adminStats.adminCount} / {adminStats.userCount}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-3 rounded-xl bg-[#e5863a]/15 px-3 py-2 text-xs font-semibold text-[#c7561b]"
                >
                  {errorMessage}
                </p>
              )}

              {infoMessage && (
                <p
                  role="status"
                  className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${
                    isLight
                      ? 'bg-[#5db0e6]/20 text-[#125688]'
                      : 'bg-[#5db0e6]/15 text-[#5db0e6]'
                  }`}
                >
                  {infoMessage}
                </p>
              )}

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex min-h-[2.85rem] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#e5863a] px-5 font-bold text-[#07111f] transition-opacity hover:opacity-90"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{lp.backToLanding}</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleRefreshToken}
                    disabled={isRefreshing}
                    className={`inline-flex min-h-[2.65rem] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                      isLight
                        ? 'border-[#0e2439]/20 bg-transparent text-[#0e2439] hover:bg-white/60'
                        : 'border-[rgb(178_213_241_/_0.2)] bg-transparent text-[#e8f2fb] hover:bg-white/5'
                    }`}
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>Refresh Token</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className={`inline-flex min-h-[2.65rem] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                      isLight
                        ? 'border-[#0e2439]/20 bg-transparent text-[#0e2439] hover:bg-white/60'
                        : 'border-[rgb(178_213_241_/_0.2)] bg-transparent text-[#e8f2fb] hover:bg-white/5'
                    }`}
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[23rem]">
              <div className="text-center">
                <p className="mb-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#c76c21]">
                  {mode === 'register' ? lp.registerEyebrow : lp.welcomeBack}
                </p>
                <h2 className="m-0 text-[1.65rem] leading-[1.2] font-extrabold tracking-tight sm:text-[1.85rem]">
                  {mode === 'register' ? lp.registerTitle : lp.formTitle}
                </h2>
                <p
                  className={`mt-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    isLight ? 'text-[#4d5f70]' : 'text-[#9db4c6]'
                  }`}
                >
                  {mode === 'register' ? lp.registerSubtitle : lp.formSubtitle}
                </p>
              </div>

              <form
                onSubmit={
                  mode === 'register' ? handleRegisterSubmit : handleLoginSubmit
                }
                noValidate
                className="mt-7 space-y-4"
              >
                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="mb-1.5 block text-xs font-semibold"
                    >
                      {lp.nameLabel}
                    </label>
                    <div className="relative">
                      <User
                        className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                          isLight ? 'text-[#5a6c7d]' : 'text-[#9db4c6]'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lp.namePlaceholder}
                        className={`h-11 w-full rounded-xl border pr-4 pl-10 text-sm transition-colors outline-none ${
                          isLight
                            ? 'border-[#0e2439]/12 bg-[#edf1f5] text-[#0e2439] placeholder:text-[#6f8091] focus:border-[#5db0e6] focus:bg-white'
                            : 'border-[rgb(178_213_241_/_0.18)] bg-[#081424] text-[#e8f2fb] placeholder:text-[#9db4c6]/60 focus:border-[#5db0e6]'
                        }`}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    {lp.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail
                      className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                        isLight ? 'text-[#5a6c7d]' : 'text-[#9db4c6]'
                      }`}
                      aria-hidden="true"
                    />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={lp.emailPlaceholder}
                      className={`h-11 w-full rounded-xl border pr-4 pl-10 text-sm transition-colors outline-none ${
                        isLight
                          ? 'border-[#0e2439]/12 bg-[#edf1f5] text-[#0e2439] placeholder:text-[#6f8091] focus:border-[#5db0e6] focus:bg-white'
                          : 'border-[rgb(178_213_241_/_0.18)] bg-[#081424] text-[#e8f2fb] placeholder:text-[#9db4c6]/60 focus:border-[#5db0e6]'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    {lp.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock
                      className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                        isLight ? 'text-[#5a6c7d]' : 'text-[#9db4c6]'
                      }`}
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={
                        mode === 'register'
                          ? 'new-password'
                          : 'current-password'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={lp.passwordPlaceholder}
                      className={`h-11 w-full rounded-xl border pr-14 pl-10 text-sm transition-colors outline-none ${
                        isLight
                          ? 'border-[#0e2439]/12 bg-[#edf1f5] text-[#0e2439] placeholder:text-[#6f8091] focus:border-[#5db0e6] focus:bg-white'
                          : 'border-[rgb(178_213_241_/_0.18)] bg-[#081424] text-[#e8f2fb] placeholder:text-[#9db4c6]/60 focus:border-[#5db0e6]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className={`absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-1 text-xs font-semibold ${
                        isLight
                          ? 'text-[#4d5f70] hover:text-[#0e2439]'
                          : 'text-[#9db4c6] hover:text-[#e8f2fb]'
                      }`}
                    >
                      {showPassword ? lp.hidePassword : lp.showPassword}
                    </button>
                  </div>
                </div>

                {mode === 'login' && (
                  <div className="flex items-center justify-between pt-0.5 text-xs">
                    <label className="flex cursor-pointer items-center gap-2 select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-3.5 w-3.5 cursor-pointer rounded accent-[#e5863a]"
                      />
                      <span>{lp.rememberMe}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null);
                        setInfoMessage(
                          'Contact ulagu2026@gmail.com or register a new account if needed.'
                        );
                      }}
                      className="cursor-pointer border-0 bg-transparent p-0 text-xs font-semibold text-[#c76c21] hover:underline"
                    >
                      {lp.forgotPassword}
                    </button>
                  </div>
                )}

                {errorMessage && (
                  <p
                    role="alert"
                    className="m-0 rounded-xl bg-[#e5863a]/15 px-3 py-2 text-xs font-semibold text-[#c7561b]"
                  >
                    {errorMessage}
                  </p>
                )}

                {infoMessage && (
                  <p
                    role="status"
                    className={`m-0 rounded-xl px-3 py-2 text-xs font-semibold ${
                      isLight
                        ? 'bg-[#5db0e6]/20 text-[#125688]'
                        : 'bg-[#5db0e6]/15 text-[#5db0e6]'
                    }`}
                  >
                    {infoMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#e5863a] font-bold text-[#0e2439] shadow-sm transition-all hover:brightness-105 disabled:cursor-wait disabled:opacity-70"
                >
                  <span>
                    {mode === 'register'
                      ? isSubmitting
                        ? lp.creatingAccountBtn
                        : lp.createAccountBtn
                      : isSubmitting
                        ? lp.signingIn
                        : lp.signIn}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <p
                className={`mt-5 mb-0 text-center text-xs ${
                  isLight ? 'text-[#4d5f70]' : 'text-[#9db4c6]'
                }`}
              >
                {mode === 'register' ? lp.alreadyHaveAccount : lp.newToUlagu}{' '}
                <button
                  type="button"
                  onClick={() =>
                    switchMode(mode === 'register' ? 'login' : 'register')
                  }
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs font-bold text-[#c76c21] hover:underline"
                >
                  {mode === 'register' ? lp.signInLink : lp.createAccount}
                </button>
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
