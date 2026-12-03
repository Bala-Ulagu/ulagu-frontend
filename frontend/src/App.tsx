import { useCallback, useEffect, useRef, useState } from 'react';
import posterGlobe from './assets/poster-globe.jpg';
import posterIndia from './assets/poster-india.jpg';
import { GlobeCanvas } from './components/GlobeCanvas';
import { Header } from './components/Header';
import { LegalPage } from './components/LegalPage';
import { type AuthSession, LoginPage } from './components/LoginPage';
import { WaitlistForm } from './components/WaitlistForm';
import { Language, PageRoute, ThemeMode, messages } from './i18n/messages';

const LANGUAGE_STORAGE_KEY = 'ulagu-language';
const THEME_STORAGE_KEY = 'ulagu-theme';
const REGISTERED_STORAGE_KEY = 'ulagu-has-registered';
const SESSION_HINT_KEY = 'ulagu-logged-in';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function getInitialRegistered(): boolean {
  try {
    return window.localStorage.getItem(REGISTERED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#/login') return 'login';
  if (hash === '#/register') return 'register';
  if (hash === '#/terms') return 'terms';
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/delete-account') return 'delete';
  return 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [hasRegistered, setHasRegistered] = useState<boolean>(
    getInitialRegistered
  );
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [phaseFill, setPhaseFill] = useState(0);
  const [litPhases, setLitPhases] = useState<boolean[]>([false, false, false]);
  const [expandedRight, setExpandedRight] = useState<string | null>(null);

  const phasesTrackRef = useRef<HTMLDivElement | null>(null);
  const phaseRefs = useRef<(HTMLElement | null)[]>([]);
  const pendingSectionRef = useRef<string | null>(null);

  const t = messages[language];
  const isTamil = language === 'ta';

  const navigateTo = useCallback(
    (page: PageRoute, sectionId?: string) => {
      if (page === 'home') {
        const targetHash = sectionId ? `#${sectionId}` : '#top';
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#');
        }

        if (currentPage !== 'home') {
          pendingSectionRef.current = sectionId ?? null;
          setCurrentPage('home');
          if (!sectionId) {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        } else if (sectionId) {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const routeHash =
        page === 'login'
          ? '#/login'
          : page === 'register'
            ? '#/register'
            : page === 'terms'
              ? '#/terms'
              : page === 'privacy'
                ? '#/privacy'
                : '#/delete-account';
      if (window.location.hash !== routeHash) {
        window.history.pushState(null, '', routeHash);
      }
      pendingSectionRef.current = null;
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentPage]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRouteFromHash();
      setCurrentPage(nextRoute);
      if (nextRoute !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover)');
    if (!hoverQuery.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
      document.documentElement.style.setProperty('--my', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const root = document.documentElement;
      const scrollableHeight = root.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      setScrollProgress(progress);
      setIsHeaderSolid(window.scrollY > 40);

      if (window.scrollY < window.innerHeight * 0.4) {
        setActiveSection('');
      }

      const track = phasesTrackRef.current;
      if (track) {
        const rect = track.getBoundingClientRect();
        const fill = Math.max(
          0,
          Math.min(1, (window.innerHeight * 0.6 - rect.top) / rect.height)
        );
        setPhaseFill(fill);
      }

      setLitPhases(
        phaseRefs.current.map((el) =>
          el ? el.getBoundingClientRect().top < window.innerHeight * 0.65 : false
        )
      );

      // Ensure any .rv element in or above the viewport stays revealed even on fast scroll
      const unrevealed = document.querySelectorAll('.rv:not([data-in="true"])');
      let stagger = 0;
      unrevealed.forEach((node) => {
        const el = node as HTMLElement;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
          el.style.setProperty('--d', String(stagger++));
          el.setAttribute('data-in', 'true');
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;

    if (pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const heroReveals = Array.from(
      document.querySelectorAll('.hero-section .rv')
    ) as HTMLElement[];
    heroReveals.forEach((el, index) => {
      el.style.setProperty('--d', String(index));
      el.setAttribute('data-in', 'true');
    });

    const revealElements = Array.from(
      document.querySelectorAll('.rv')
    ) as HTMLElement[];
    const revealObserver = new IntersectionObserver(
      (entries) => {
        let delayIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          if (!target.hasAttribute('data-in')) {
            target.style.setProperty('--d', String(delayIndex++));
            target.setAttribute('data-in', 'true');
          }
          revealObserver.unobserve(target);
        });
      },
      { threshold: 0.05 }
    );

    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.setAttribute('data-in', 'true');
      } else if (!el.hasAttribute('data-in')) {
        revealObserver.observe(el);
      }
    });

    const sectionElements = Array.from(
      document.querySelectorAll('main section[id]')
    );
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    sectionElements.forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, [currentPage]);

  useEffect(() => {
    let hasSessionHint = false;
    try {
      hasSessionHint = window.localStorage.getItem(SESSION_HINT_KEY) === 'true';
    } catch {
      hasSessionHint = false;
    }
    if (!hasSessionHint) return;

    let cancelled = false;
    fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AuthSession | null) => {
        if (cancelled) return;
        if (data?.user && data?.accessToken) {
          setAuthSession(data);
          setHasRegistered(true);
        } else {
          try {
            window.localStorage.removeItem(SESSION_HINT_KEY);
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  const markRegistered = useCallback(() => {
    setHasRegistered(true);
    try {
      window.localStorage.setItem(REGISTERED_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleAuthSuccess = useCallback((session: AuthSession) => {
    setAuthSession(session);
    try {
      window.localStorage.setItem(SESSION_HINT_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
    } finally {
      setAuthSession(null);
      try {
        window.localStorage.removeItem(SESSION_HINT_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  if (currentPage === 'login' || currentPage === 'register') {
    return (
      <LoginPage
        initialMode={currentPage === 'register' ? 'register' : 'login'}
        language={language}
        theme={theme}
        t={t}
        session={authSession}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
        onNavigate={navigateTo}
        onAuthSuccess={handleAuthSuccess}
        onRegistered={markRegistered}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <div id="top" className="relative min-h-screen text-[var(--ink)]">
      <GlobeCanvas />
      <div className="glow" aria-hidden="true" />
      <div
        className="scroll-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Header
        language={language}
        theme={theme}
        t={t}
        isSolid={isHeaderSolid}
        activeSection={activeSection}
        currentPage={currentPage}
        hasRegistered={hasRegistered}
        authUserName={authSession?.user.name}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
        onNavigate={navigateTo}
      />

      {currentPage === 'home' ? (
        <main>
          {/* Hero Section */}
          <section className="hero-section relative z-[1] flex min-h-[100svh] items-center pt-28 pb-24 min-[900px]:py-32">
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="hero-pill-dot rv inline-flex items-center gap-[0.6rem] rounded-full border border-[var(--line)] px-[0.9rem] py-[0.4rem] text-[0.8rem] font-bold tracking-[0.06em] uppercase">
                <span>{t.heroPill}</span>
              </p>

              <h1
                className={
                  isTamil
                    ? 'rv mt-[1.2rem] mb-4 max-w-full text-[clamp(1.15rem,4.1vw,3.9rem)] leading-[1.22] font-extrabold tracking-[-0.02em]'
                    : 'rv mt-[1.2rem] mb-4 max-w-full text-[clamp(1.75rem,6.2vw,5.2rem)] leading-[1.06] font-extrabold tracking-[-0.04em]'
                }
              >
                {t.heroTitleLines.map((line) => (
                  <span
                    key={line}
                    className="block min-[360px]:whitespace-nowrap"
                  >
                    {line}
                  </span>
                ))}
              </h1>

              <p
                lang="ta"
                className="tamil rv mb-4 text-[1.25rem] font-extrabold text-[#e5863a]"
              >
                {t.heroTamilLine}
              </p>

              <p
                className={`rv text-[1.1rem] text-[var(--muted)] ${
                  isTamil ? 'max-w-[42rem]' : 'max-w-[36rem]'
                }`}
              >
                {t.heroParagraph}
              </p>

              <div className="rv mt-7 flex flex-wrap gap-3">
                <a
                  href="#join"
                  className="inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center rounded-full border border-[#e5863a] bg-[#e5863a] px-6 py-[0.7rem] font-bold text-[#07111f] transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                >
                  {t.joinWaitlist}
                </a>
                <a
                  href="#features"
                  className="inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center rounded-full border border-[var(--ink)] bg-transparent px-6 py-[0.7rem] font-bold text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                >
                  {t.seeInside}
                </a>
              </div>
            </div>
          </section>

          {/* 01 / Fundamental Rights */}
          <section
            id="rights"
            className="relative z-[1] py-24 min-[900px]:py-32"
          >
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                01 / <span className="tamil">{t.rightsLabel}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mb-10 max-w-[26ch] text-[clamp(1.55rem,4vw,3.15rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mb-10 max-w-[20ch] text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.rightsTitle}
              </h2>

              <ol className="glass-list m-0 list-none border-t border-[var(--line)] p-0">
                {t.rightsList.map((right) => {
                  const isExpanded = expandedRight === right.number;
                  return (
                    <li
                      key={right.number}
                      className="rv border-b border-[var(--line)] bg-[var(--bg-row)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedRight(isExpanded ? null : right.number)
                        }
                        className={`flex w-full cursor-pointer items-baseline gap-4 sm:gap-6 border-0 bg-transparent py-[1.2rem] text-left font-semibold text-[var(--ink)] transition-[padding,color] duration-300 hover:pl-5 hover:text-[var(--blue)] ${
                          isTamil
                            ? 'text-[clamp(1.05rem,2.4vw,1.75rem)] leading-[1.35]'
                            : 'text-[clamp(1.2rem,3vw,2rem)]'
                        }`}
                      >
                        <span className="min-w-[2rem] text-[0.8rem] font-extrabold tabular-nums text-[#e5863a]">
                          {right.number}
                        </span>
                        <span className="flex-1">{right.title}</span>
                        <span className="ml-auto shrink-0 whitespace-nowrap text-xs font-bold tracking-wider uppercase text-[var(--muted)]">
                          {right.articles}
                        </span>
                      </button>
                      {isExpanded && (
                        <div className="pb-5 pl-14 pr-4 text-base text-[var(--muted)]">
                          <p className="m-0 max-w-[46rem]">{right.summary}</p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* 02 / What's inside */}
          <section
            id="features"
            className="relative z-[1] py-24 min-[900px]:py-32"
          >
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                02 / <span>{t.navFeatures}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mb-10 max-w-[26ch] text-[clamp(1.55rem,4vw,3.15rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mb-10 max-w-[20ch] text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.featuresTitle}
              </h2>

              <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 min-[900px]:grid-cols-3">
                {t.featuresList.map((feature) => (
                  <article
                    key={feature.number}
                    className={`glass-card rv rounded-[1.2rem] border border-[var(--line)] bg-[var(--bg-card)] p-[1.6rem] transition-[transform,border-color] duration-300 hover:-translate-y-[0.3rem] hover:border-[var(--blue)] ${
                      feature.wide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="text-[0.85rem] font-extrabold tabular-nums text-[#e5863a]">
                      {feature.number}
                    </span>
                    <h3
                      className={`my-2 text-2xl font-bold ${
                        feature.tamilTitle ? 'tamil' : ''
                      }`}
                    >
                      {feature.title}
                    </h3>
                    <p className="m-0 max-w-[34rem] text-[var(--muted)]">
                      {feature.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 03 / How it works */}
          <section id="how" className="relative z-[1] py-24 min-[900px]:py-32">
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                03 / <span>{t.navHow}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mb-10 max-w-[26ch] text-[clamp(1.55rem,4vw,3.15rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mb-10 max-w-[20ch] text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.howTitle}
              </h2>

              <div
                ref={phasesTrackRef}
                className="phases-track relative grid gap-14 pl-10"
              >
                <i
                  className="phase-fill"
                  aria-hidden="true"
                  style={{ transform: `scaleY(${phaseFill})` }}
                />
                {t.phasesList.map((phase, idx) => (
                  <article
                    key={phase.number}
                    ref={(el) => {
                      phaseRefs.current[idx] = el;
                    }}
                    className={`phase-item rv relative ${
                      litPhases[idx] ? 'lit' : ''
                    }`}
                  >
                    <div className="phase-num text-[clamp(3rem,10vw,7rem)] leading-none font-extrabold tabular-nums">
                      {phase.number}
                    </div>
                    <h3 className="my-2 text-2xl font-bold">{phase.title}</h3>
                    <p className="m-0 max-w-[34rem] text-[var(--muted)]">
                      {phase.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 04 / Team */}
          <section
            id="team"
            className="relative z-[1] py-24 min-[900px]:py-32"
          >
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                04 / <span>{t.navTeam}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mb-10 max-w-[26ch] text-[clamp(1.55rem,4vw,3.15rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mb-10 max-w-[20ch] text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.teamTitle}
              </h2>

              <div
                className="grid gap-4"
                style={{
                  gridTemplateColumns:
                    'repeat(auto-fit, minmax(min(100%, 18rem), 1fr))',
                }}
              >
                {t.teamList.map((member) => (
                  <article
                    key={member.name}
                    className="glass-card rv rounded-[1.2rem] border border-[var(--line)] bg-[var(--bg-card)] p-[1.6rem] transition-[transform,border-color] duration-300 hover:-translate-y-[0.3rem] hover:border-[var(--blue)]"
                  >
                    <h3 className="my-2 text-2xl font-bold">{member.name}</h3>
                    <p className="mb-2.5 font-bold text-[#e5863a]">
                      {member.role}
                    </p>
                    <p className="m-0 max-w-[34rem] text-[var(--muted)]">
                      {member.bio}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 05 / Coming soon */}
          <section
            id="coming-soon"
            className="relative z-[1] py-24 min-[900px]:py-32"
          >
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                05 / <span>{t.comingSoonLabel}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mb-10 max-w-[26ch] text-[clamp(1.55rem,4vw,3.15rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mb-10 max-w-[20ch] text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.comingSoonTitle}
              </h2>

              <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
                <figure className="rv m-0 overflow-hidden rounded-[1.2rem] border border-[var(--line)] bg-[var(--bg2)] transition-[transform,border-color] duration-300 hover:-translate-y-[0.3rem] hover:border-[var(--blue)]">
                  <img
                    src={posterIndia}
                    width={1080}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    alt={t.posterIndiaAlt}
                    className="block aspect-square h-auto w-full object-cover"
                  />
                </figure>
                <figure className="rv m-0 overflow-hidden rounded-[1.2rem] border border-[var(--line)] bg-[var(--bg2)] transition-[transform,border-color] duration-300 hover:-translate-y-[0.3rem] hover:border-[var(--blue)]">
                  <img
                    src={posterGlobe}
                    width={1080}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    alt={t.posterGlobeAlt}
                    className="block aspect-square h-auto w-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </section>

          {/* 06 / Join the waitlist */}
          <section
            id="join"
            className="relative z-[1] py-24 text-center min-[900px]:py-32"
          >
            <div className="mx-auto w-full max-w-[74rem] px-5 sm:px-8">
              <p className="rv mb-4 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
                06 / <span>{t.joinWaitlist}</span>
              </p>
              <h2
                className={
                  isTamil
                    ? 'rv mx-auto mb-10 max-w-full text-[clamp(1.45rem,3.9vw,3.25rem)] leading-[1.24] font-bold tracking-[-0.015em]'
                    : 'rv mx-auto mb-10 max-w-[20ch] text-[clamp(2.2rem,7vw,5rem)] leading-[1.1] font-bold tracking-[-0.03em]'
                }
              >
                {t.joinTitleLines.map((line) => (
                  <span
                    key={line}
                    className="block sm:whitespace-nowrap"
                  >
                    {line}
                  </span>
                ))}
              </h2>
              <p
                className={`rv mx-auto text-[1.1rem] text-[var(--muted)] ${
                  isTamil ? 'max-w-[44rem]' : 'max-w-[36rem]'
                }`}
              >
                {t.joinText}
              </p>
              <WaitlistForm
                language={language}
                t={t}
                onOpenPrivacy={() => navigateTo('privacy')}
              />
            </div>
          </section>
        </main>
      ) : (
        <LegalPage
          page={currentPage}
          t={t}
          isTamil={isTamil}
          onNavigate={navigateTo}
        />
      )}

      <footer className="relative z-[1] border-t border-[var(--line)] bg-[var(--bg)] pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] text-[0.9rem] text-[var(--muted)]">
        <div className="mx-auto grid w-full max-w-[74rem] gap-4 px-5 sm:px-8 min-[900px]:grid-cols-[1fr_auto] min-[900px]:items-center">
          <div>
            <p className="m-0">{t.footerDescription}</p>
            <p className="mt-2.5 mb-0 flex flex-wrap gap-x-5 gap-y-1.5">
              <a
                href="#/terms"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('terms');
                }}
                className="underline underline-offset-[3px] transition-colors hover:text-[var(--blue)]"
              >
                {t.termsLink}
              </a>
              <a
                href="#/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('privacy');
                }}
                className="underline underline-offset-[3px] transition-colors hover:text-[var(--blue)]"
              >
                {t.privacyLink}
              </a>
              <a
                href="#/delete-account"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('delete');
                }}
                className="underline underline-offset-[3px] transition-colors hover:text-[var(--blue)]"
              >
                {t.deleteLink}
              </a>
              <a
                href="mailto:ulagu2026@gmail.com"
                className="underline underline-offset-[3px] transition-colors hover:text-[var(--blue)]"
              >
                ulagu2026@gmail.com
              </a>
            </p>
            <p className="mt-2.5 mb-0 text-[0.82rem]">{t.footerLegal}</p>
          </div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={t.backToTop}
            className="w-fit font-extrabold text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
          >
            ↑
          </a>
        </div>
      </footer>
    </div>
  );
}