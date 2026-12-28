'use client'

import { useRouter } from 'next/navigation'
import { localeCookieName, type Locale } from 'app/i18n/config'

export function LanguageToggle({
  locale,
  label,
}: {
  locale: Locale
  label: string
}) {
  const router = useRouter()

  function setLocale(next: Locale) {
    if (next === locale) return
    document.cookie = `${localeCookieName}=${next};path=/;max-age=31536000;samesite=lax`
    document.documentElement.lang = next
    router.refresh()
  }

  return (
    <div
      className="flex shrink-0 items-center text-sm text-neutral-600 dark:text-neutral-400"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={
          locale === 'en'
            ? 'px-2 py-2 font-medium text-neutral-900 dark:text-neutral-100'
            : 'px-2 py-2 hover:text-neutral-800 dark:hover:text-neutral-200'
        }
        aria-label="EN, English"
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
      <span className="text-neutral-400 dark:text-neutral-600" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        onClick={() => setLocale('ko')}
        className={
          locale === 'ko'
            ? 'px-2 py-2 font-medium text-neutral-900 dark:text-neutral-100'
            : 'px-2 py-2 hover:text-neutral-800 dark:hover:text-neutral-200'
        }
        aria-label="KO, 한국어"
        aria-pressed={locale === 'ko'}
      >
        KO
      </button>
    </div>
  )
}
