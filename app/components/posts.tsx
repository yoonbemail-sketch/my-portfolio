import Link from 'next/link'
import { formatDate, getSortedPosts } from 'app/blog/utils'
import { getDictionary } from 'app/i18n/dictionaries'
import type { Locale } from 'app/i18n/config'

export function BlogPosts({
  locale,
  heading: Heading = 'h3',
}: {
  locale: Locale
  heading?: 'h2' | 'h3'
}) {
  const t = getDictionary(locale)

  return (
    <div className="flex flex-col gap-6">
      {getSortedPosts(locale).map((post) => (
        <div key={post.slug} className="flex flex-col gap-1">
          <Link className="group block" href={`/blog/${post.slug}`}>
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <time
                  dateTime={post.metadata.publishedAt}
                  className="shrink-0 text-sm tabular-nums text-neutral-500 dark:text-neutral-400 sm:w-[7.5rem]"
                >
                  {formatDate(post.metadata.publishedAt, locale)}
                </time>
                <Heading className="text-base font-medium tracking-tight text-neutral-900 group-hover:underline group-hover:underline-offset-4 dark:text-neutral-100">
                  {post.metadata.title}
                </Heading>
              </div>
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:pl-[calc(7.5rem+0.75rem)]">
                {post.metadata.summary}
              </p>
            </div>
          </Link>
          {post.metadata.tools ? (
            <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 sm:pl-[calc(7.5rem+0.75rem)]">
              {t.posts.tools}: {post.metadata.tools}
              {post.metadata.demo ? (
                <>
                  {' · '}
                  <a
                    href={post.metadata.demo}
                    className="underline underline-offset-4 hover:text-neutral-900 dark:hover:text-neutral-100"
                  >
                    {post.metadata.demoLabel}
                  </a>
                </>
              ) : null}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  )
}
