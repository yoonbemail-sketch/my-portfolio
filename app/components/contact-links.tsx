import { getDictionary } from 'app/i18n/dictionaries'
import type { Locale } from 'app/i18n/config'

export const contact = {
  email: 'mailto:yoonbemail@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yoondata/',
  github: 'https://github.com/yoonbemail-sketch',
}

export function ContactLinks({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const link =
    'underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-700 dark:decoration-neutral-600 dark:hover:decoration-neutral-300'

  return (
    <ul
      aria-label={t.nav.contact}
      className="flex flex-wrap gap-x-5 gap-y-2 text-neutral-900 dark:text-neutral-100"
    >
      <li>
        <a className={link} href={contact.email}>
          {locale === 'ko' ? '이메일' : 'Email'}
        </a>
      </li>
      <li>
        <a
          className={link}
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          className={link}
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </li>
    </ul>
  )
}
