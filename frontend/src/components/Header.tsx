import { useEffect, useState } from 'react';
import { Link, Moon, Sun } from 'lucide-react';
import ulaguLogo from '../brandlogo/brandlogo';
import { Language, LocaleMessages, PageRoute, ThemeMode } from '../i18n/messages';
import UlaguLogo from '../brandlogo/brandlogo';

interface HeaderProps {
  language: Language;
  theme: ThemeMode;
  t: LocaleMessages;
  isSolid: boolean;
  activeSection: string;
  currentPage: PageRoute;
  hasRegistered: boolean;
  authUserName?: string;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({
  language,
  theme,
  t,
  isSolid,
  activeSection,
  currentPage,
  hasRegistered,
  authUserName,
  onLanguageChange,
  onThemeChange,
  onNavigate,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    event.preventDefault();
    closeMenu();
    onNavigate('home', sectionId);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-20 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300 ${isSolid
          ? 'border-b border-[var(--line)] bg-[var(--bg-header)] backdrop-blur-[10px]'
          : ''
        }`}
    >
      <div className="mx-auto flex min-h-[4.25rem] w-full max-w-[74rem] items-center gap-2 px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e)}
          aria-label="Ulagu உலகு"
          className="mr-auto flex shrink-0 items-baseline gap-2 font-extrabold tracking-[0.14em] whitespace-nowrap"
        >
          {/* <img
            src={ulaguLogo}
            alt="Ulagu உலகு"
            width={104}
            height={41}
            className="block h-[2.6rem] w-auto"
          /> */}

            <UlaguLogo />


        </a>

        <nav
          id="primary-navigation"
          aria-label={t.navLabel}
          className={`${menuOpen ? 'grid' : 'hidden'
            } absolute top-full right-0 left-0 gap-1 border-b border-[var(--line)] bg-[var(--bg2)] px-5 py-4 min-[900px]:static min-[900px]:flex min-[900px]:items-center min-[900px]:border-0 min-[900px]:bg-transparent min-[900px]:p-0`}
        >
          <a
            href="#features"
            onClick={(e) => handleNavClick(e, 'features')}
            aria-current={
              currentPage === 'home' && activeSection === 'features'
                ? 'true'
                : undefined
            }
            className={`nav-link-arrow flex min-h-[2.75rem] shrink-0 items-center rounded-[0.6rem] px-3 py-1.5 font-semibold whitespace-nowrap transition-colors hover:text-[var(--blue)] min-[900px]:px-2.5 min-[900px]:text-[0.8rem] ${currentPage === 'home' && activeSection === 'features'
                ? 'bg-[rgb(93_176_230_/_0.16)]'
                : ''
              }`}
          >
            {t.navFeatures}
          </a>
          <a
            href="#how"
            onClick={(e) => handleNavClick(e, 'how')}
            aria-current={
              currentPage === 'home' && activeSection === 'how'
                ? 'true'
                : undefined
            }
            className={`nav-link-arrow flex min-h-[2.75rem] shrink-0 items-center rounded-[0.6rem] px-3 py-1.5 font-semibold whitespace-nowrap transition-colors hover:text-[var(--blue)] min-[900px]:px-2.5 min-[900px]:text-[0.8rem] ${currentPage === 'home' && activeSection === 'how'
                ? 'bg-[rgb(93_176_230_/_0.16)]'
                : ''
              }`}
          >
            {t.navHow}
          </a>
          <a
            href="#team"
            onClick={(e) => handleNavClick(e, 'team')}
            aria-current={
              currentPage === 'home' && activeSection === 'team'
                ? 'true'
                : undefined
            }
            className={`nav-link-arrow flex min-h-[2.75rem] shrink-0 items-center rounded-[0.6rem] px-3 py-1.5 font-semibold whitespace-nowrap transition-colors hover:text-[var(--blue)] min-[900px]:px-2.5 min-[900px]:text-[0.8rem] ${currentPage === 'home' && activeSection === 'team'
                ? 'bg-[rgb(93_176_230_/_0.16)]'
                : ''
              }`}
          >
            {t.navTeam}
          </a>
          <a
            href={hasRegistered ? '#/login' : '#/register'}
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              onNavigate(hasRegistered ? 'login' : 'register');
            }}
            className="flex min-h-[2.75rem] shrink-0 items-center justify-center rounded-[0.6rem] border border-[var(--line)] px-3 py-1.5 font-semibold text-[var(--ink)] whitespace-nowrap transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)] min-[900px]:px-3 min-[900px]:text-[0.8rem]"
          >
            {authUserName || t.navLogin}
          </a>
          {currentPage === 'home' && (
            <a
              href="#join"
              onClick={(e) => handleNavClick(e, 'join')}
              aria-current={activeSection === 'join' ? 'true' : undefined}
              className="nav-link-arrow nav-join-link flex min-h-[2.75rem] shrink-0 items-center justify-center rounded-[0.6rem] bg-[var(--orange)] px-3 py-1.5 font-semibold text-[#07111f] whitespace-nowrap transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)] min-[900px]:px-2.5 min-[900px]:text-[0.8rem]"
            >
              {t.joinWaitlist}
            </a>
          )}
        </nav>

        <div
          className="flex items-center rounded-full border border-[var(--line)] p-[0.1rem]"
          role="group"
          aria-label={t.themeSwitchLabel}
        >
          <button
            type="button"
            onClick={() => onThemeChange('light')}
            aria-pressed={theme === 'light'}
            aria-label={t.lightTheme}
            title={t.lightTheme}
            className={`flex h-[2.35rem] w-[2.35rem] cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${theme === 'light'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--ink)] hover:text-[var(--blue)]'
              }`}
          >
            <Sun className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onThemeChange('dark')}
            aria-pressed={theme === 'dark'}
            aria-label={t.darkTheme}
            title={t.darkTheme}
            className={`flex h-[2.35rem] w-[2.35rem] cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${theme === 'dark'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--ink)] hover:text-[var(--blue)]'
              }`}
          >
            <Moon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex rounded-full border border-[var(--line)] p-[0.1rem]"
          role="group"
          aria-label={t.languageSelector}
        >
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
            aria-label={t.english}
            className={`min-h-[2.35rem] min-w-[2.6rem] cursor-pointer rounded-full border-0 text-xs font-bold whitespace-nowrap transition-colors ${language === 'en'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--ink)] hover:text-[var(--blue)]'
              }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('ta')}
            aria-pressed={language === 'ta'}
            aria-label={t.tamil}
            className={`tamil min-h-[2.35rem] min-w-[2.6rem] cursor-pointer rounded-full border-0 px-2 text-xs font-bold whitespace-nowrap transition-colors ${language === 'ta'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--ink)] hover:text-[var(--blue)]'
              }`}
          >
            தமிழ்
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          className="grid h-11 w-11 cursor-pointer content-center justify-items-center gap-[0.3rem] rounded-xl border border-[var(--line)] bg-transparent text-[var(--ink)] min-[900px]:hidden"
        >
          <span className="h-[2px] w-[1.1rem] bg-current" />
          <span className="h-[2px] w-[1.1rem] bg-current" />
          <span className="h-[2px] w-[1.1rem] bg-current" />
        </button>
      </div>
    </header>
  );
}
