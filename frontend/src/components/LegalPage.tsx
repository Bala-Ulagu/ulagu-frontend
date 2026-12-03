import { FormEvent, useState } from 'react';
import { ArrowLeft, ShieldCheck, Trash2 } from 'lucide-react';
import { LocaleMessages, PageRoute } from '../i18n/messages';

interface LegalPageProps {
  page: Exclude<PageRoute, 'home' | 'login' | 'register'>;
  t: LocaleMessages;
  isTamil: boolean;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function LegalPage({ page, t, isTamil, onNavigate }: LegalPageProps) {
  const doc =
    page === 'terms'
      ? t.termsPage
      : page === 'privacy'
        ? t.privacyPage
        : t.deletePage;

  const [emailInput, setEmailInput] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [deleteToken, setDeleteToken] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const isVerifiedForInput =
    Boolean(deleteToken) &&
    verifiedEmail.length > 0 &&
    emailInput.trim().toLowerCase() === verifiedEmail;

  const handleInputChange = (nextValue: string) => {
    setEmailInput(nextValue);
    // Immediately invalidate prior verification if user edits the ID
    if (deleteToken || verifiedEmail || status) {
      setDeleteToken('');
      setVerifiedEmail('');
      setStatus(null);
    }
  };

  const handleCheckId = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = emailInput.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    setDeleteToken('');
    setVerifiedEmail('');

    if (!emailPattern.test(normalized)) {
      setStatus({ type: 'error', message: t.deleteForm.invalidEmail });
      return;
    }

    setIsChecking(true);
    setStatus(null);

    try {
      const response = await fetch('/api/account/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ email: normalized }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        exists?: boolean;
        deleteToken?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data.error || t.deleteForm.requestError,
        });
        return;
      }

      if (data.exists && typeof data.deleteToken === 'string') {
        setVerifiedEmail(normalized);
        setDeleteToken(data.deleteToken);
        setStatus({ type: 'success', message: t.deleteForm.verifiedFound });
      } else {
        setStatus({ type: 'error', message: t.deleteForm.notFound });
      }
    } catch {
      setStatus({ type: 'error', message: t.deleteForm.requestError });
    } finally {
      setIsChecking(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!isVerifiedForInput || !deleteToken) return;

    setIsDeleting(true);
    setStatus(null);

    try {
      const response = await fetch('/api/account/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          email: verifiedEmail,
          deleteToken,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        deleted?: boolean;
        error?: string;
      };

      if (!response.ok || !data.deleted) {
        setDeleteToken('');
        setVerifiedEmail('');
        setStatus({
          type: 'error',
          message: data.error || t.deleteForm.requestError,
        });
        return;
      }

      setEmailInput('');
      setVerifiedEmail('');
      setDeleteToken('');
      setStatus({ type: 'success', message: t.deleteForm.deletedSuccess });
    } catch {
      setStatus({ type: 'error', message: t.deleteForm.requestError });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <main className="relative z-[1] min-h-[calc(100vh-14rem)] pt-32 pb-24">
      <div className="mx-auto w-full max-w-[54rem] px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-8 inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-full border border-[rgb(178_213_241_/_0.18)] bg-[rgb(13_28_46_/_0.82)] px-4 py-2 text-sm font-semibold text-[#e8f2fb] transition-colors hover:border-[#5db0e6] hover:text-[#5db0e6]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backToHome}</span>
        </button>

        <p className="mb-3 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase text-[#e5863a]">
          {doc.eyebrow}
        </p>

        <h1
          className={
            isTamil
              ? 'mb-4 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.2] font-extrabold tracking-[-0.02em]'
              : 'mb-4 text-[clamp(2.1rem,5.5vw,3.8rem)] leading-[1.08] font-extrabold tracking-[-0.035em]'
          }
        >
          {doc.title}
        </h1>

        <p className="mb-6 text-sm font-semibold text-[#5db0e6]">
          {doc.lastUpdated}
        </p>

        <p className="mb-10 max-w-[44rem] text-[1.05rem] leading-relaxed text-[#9db4c6]">
          {doc.intro}
        </p>

        <div className="space-y-5">
          {doc.sections.map((section) => (
            <section
              key={section.number}
              className="rounded-[1.2rem] border border-[rgb(178_213_241_/_0.18)] bg-[rgb(13_28_46_/_0.82)] p-6 sm:p-8"
            >
              <div className="mb-3 flex items-baseline gap-3">
                <span className="text-[0.85rem] font-extrabold tabular-nums text-[#e5863a]">
                  {section.number}
                </span>
                <h2 className="m-0 text-xl font-bold text-[#e8f2fb] sm:text-2xl">
                  {section.heading}
                </h2>
              </div>
              <div className="space-y-3 text-[#9db4c6]">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="m-0 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {page === 'delete' && (
          <section
            aria-labelledby="delete-verify-heading"
            className="mt-8 rounded-[1.2rem] border border-[rgb(178_213_241_/_0.18)] bg-[rgb(13_28_46_/_0.9)] p-6 sm:p-8"
          >
            <div className="mb-2 flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#5db0e6]" aria-hidden="true" />
              <h2
                id="delete-verify-heading"
                className="m-0 text-xl font-bold text-[#e8f2fb] sm:text-2xl"
              >
                {t.deleteForm.heading}
              </h2>
            </div>

            <p className="mb-5 text-sm leading-relaxed text-[#9db4c6]">
              {t.deleteForm.description}
            </p>

            <form onSubmit={handleCheckId} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="delete-account-id"
                  className="mb-1.5 block text-sm font-bold text-[#e8f2fb]"
                >
                  {t.deleteForm.inputLabel}
                </label>
                <div className="grid gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto]">
                  <input
                    id="delete-account-id"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t.deleteForm.inputPlaceholder}
                    value={emailInput}
                    onChange={(e) => handleInputChange(e.target.value)}
                    required
                    className="min-h-[3.25rem] w-full rounded-full border border-[rgb(178_213_241_/_0.18)] bg-[#07111f] px-[1.1rem] py-2.5 text-[#e8f2fb] placeholder:text-[#9db4c6]/60"
                  />
                  <button
                    type="submit"
                    disabled={isChecking || isDeleting}
                    className="inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center rounded-full border border-[#5db0e6] bg-[#5db0e6] px-6 py-[0.7rem] font-bold whitespace-nowrap text-[#07111f] transition-colors duration-200 hover:border-[#e8f2fb] hover:bg-[#e8f2fb] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isChecking
                      ? t.deleteForm.checkingButton
                      : t.deleteForm.checkButton}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  disabled={!isVerifiedForInput || isDeleting || isChecking}
                  aria-disabled={!isVerifiedForInput || isDeleting || isChecking}
                  className={`inline-flex min-h-[3.1rem] items-center justify-center gap-2 rounded-full border px-6 py-[0.65rem] font-bold whitespace-nowrap transition-colors duration-200 ${
                    isVerifiedForInput && !isDeleting
                      ? 'cursor-pointer border-[#e5863a] bg-[#e5863a] text-[#07111f] hover:border-[#e8f2fb] hover:bg-[#e8f2fb]'
                      : 'cursor-not-allowed border-[rgb(178_213_241_/_0.18)] bg-[rgb(178_213_241_/_0.08)] text-[#9db4c6]/60'
                  }`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isDeleting
                      ? t.deleteForm.deletingButton
                      : t.deleteForm.deleteButton}
                  </span>
                </button>
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`m-0 pt-1 text-sm font-bold ${
                    status.type === 'error'
                      ? 'text-[#e5863a]'
                      : 'text-[#5db0e6]'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </section>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-[rgb(178_213_241_/_0.18)] pt-6 text-sm text-[#9db4c6]">
          {page !== 'terms' && (
            <a
              href="#/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="underline underline-offset-[3px] transition-colors hover:text-[#5db0e6]"
            >
              {t.termsLink}
            </a>
          )}
          {page !== 'privacy' && (
            <a
              href="#/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="underline underline-offset-[3px] transition-colors hover:text-[#5db0e6]"
            >
              {t.privacyLink}
            </a>
          )}
          {page !== 'delete' && (
            <a
              href="#/delete-account"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('delete');
              }}
              className="underline underline-offset-[3px] transition-colors hover:text-[#5db0e6]"
            >
              {t.deleteLink}
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
