import Link from 'next/link'
import { formatDate, getBlogPosts } from 'app/blog/utils'
import type { Locale } from 'app/i18n/config'

export function BlogPosts({
  locale,
  heading: Heading = 'h3',
}: {
  locale: Locale
  heading?: 'h2' | 'h3'
}) {
  let allBlogs = getBlogPosts(locale)

  return (
    <div className="flex flex-col gap-6">
      {allBlogs
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1
          }
          return 1
        })
        .map((post) => (
          <Link
            key={post.slug}
            className="group block"
            href={`/blog/${post.slug}`}
          >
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
        ))}
    </div>
  )
}
