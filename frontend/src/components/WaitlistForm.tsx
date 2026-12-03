import { FormEvent, useState } from 'react';
import { Language, LocaleMessages } from '../i18n/messages';

const WAITLIST = {
  FORM_URL:
    'https://docs.google.com/forms/d/e/1FAIpQLSdV4TWelmvFSv7g6EH3CM8cvh0IP1eV7udN2IBTIu2LucoR1g/viewform',
  EMAIL_ENTRY: 'entry.276694625',
  LANGUAGE_ENTRY: 'entry.1138279952',
};

interface WaitlistFormProps {
  language: Language;
  t: LocaleMessages;
  onOpenPrivacy: () => void;
}

export function WaitlistForm({
  language,
  t,
  onOpenPrivacy,
}: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!consent) {
      setStatus({ type: 'error', message: t.consentMissing });
      return;
    }

    if (!emailPattern.test(trimmed)) {
      setStatus({ type: 'error', message: t.waitlistInvalidEmail });
      return;
    }

    if (!WAITLIST.FORM_URL) {
      setStatus({ type: 'error', message: t.waitlistNotConfigured });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const apiRes = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          email: trimmed,
          language,
          consent: true,
        }),
      });

      if (!apiRes.ok) {
        throw new Error('Backend waitlist registration failed');
      }

      const body = new FormData();
      body.append(WAITLIST.EMAIL_ENTRY, trimmed);
      if (WAITLIST.LANGUAGE_ENTRY) {
        body.append(
          WAITLIST.LANGUAGE_ENTRY,
          language === 'ta' ? 'Tamil' : 'English'
        );
      }

      // Forward to Google Form in parallel (ignore cross-origin network errors if offline/blocked)
      fetch(WAITLIST.FORM_URL.replace(/\/viewform.*$/, '/formResponse'), {
        method: 'POST',
        mode: 'no-cors',
        body,
      }).catch(() => undefined);

      setEmail('');
      setConsent(false);
      setStatus({ type: 'success', message: t.waitlistSuccess });
    } catch {
      setStatus({ type: 'error', message: t.waitlistError });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id="waitlist-form"
      onSubmit={handleSubmit}
      noValidate
      className={`rv mx-auto mt-8 text-left ${
        language === 'ta' ? 'max-w-[43rem]' : 'max-w-[36rem]'
      }`}
    >
      <label htmlFor="waitlist-email" className="mb-1.5 block font-bold">
        {t.emailLabel}
      </label>
      <div className="grid gap-3 sm:grid-cols-[minmax(15rem,1fr)_auto]">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="min-h-[3.25rem] w-full rounded-full border border-[var(--line)] bg-[var(--bg2)] px-[1.1rem] py-2.5 text-[var(--ink)] placeholder:text-[var(--muted)]/60"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center rounded-full border border-[#e5863a] bg-[#e5863a] px-6 py-[0.7rem] font-bold whitespace-nowrap text-[#07111f] transition-colors duration-200 hover:border-[#e8f2fb] hover:bg-[#e8f2fb] disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? t.submittingWaitlist : t.submitWaitlist}
        </button>
      </div>

      <label className="mt-3.5 flex cursor-pointer items-start gap-2.5 text-[0.9rem] font-normal text-[#9db4c6]">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 h-[1.1rem] w-[1.1rem] shrink-0 cursor-pointer accent-[#e5863a]"
        />
        <span>
          {t.consentPrefix}
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacy();
            }}
            className="text-[#e8f2fb] underline underline-offset-[3px] transition-colors hover:text-[#5db0e6]"
          >
            {t.consentLinkText}
          </a>
          {t.consentSuffix}
        </span>
      </label>

      {status && (
        <p
          id="waitlist-feedback"
          role="status"
          className={`mt-3 font-bold ${
            status.type === 'error' ? 'text-[#e5863a]' : 'text-[#5db0e6]'
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
