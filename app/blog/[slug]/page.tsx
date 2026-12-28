import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { formatDate, getBlogPosts } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'
import { getDictionary } from 'app/i18n/dictionaries'
import { getLocale } from 'app/i18n/get-locale'
import { locales } from 'app/i18n/config'

export async function generateStaticParams() {
  let posts = getBlogPosts('en')

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}) {
  let params = await props.params
  let locale = await getLocale()
  let post =
    getBlogPosts(locale).find((post) => post.slug === params.slug) ??
    locales
      .map((l) => getBlogPosts(l).find((p) => p.slug === params.slug))
      .find((p) => p !== undefined)
  if (!post) {
    return
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata
  let ogImage = image
    ? image
    : `${baseUrl}/og?post=${post.slug}&lang=${locale}`

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      siteName: 'Yoon Lee · Portfolio',
      type: 'article',
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Blog(props: {
  params: Promise<{ slug: string }>
}) {
  let params = await props.params
  let locale = await getLocale()
  let post = getBlogPosts(locale).find((post) => post.slug === params.slug)

  if (!post) {
    notFound()
  }

  const t = getDictionary(locale)

  return (
    <section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${baseUrl}${post.metadata.image}`
              : `${baseUrl}/og?post=${post.slug}&lang=${locale}`,
            url: `${baseUrl}/blog/${post.slug}`,
            inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
            author: {
              '@type': 'Person',
              name: 'Yoon Lee',
            },
          }),
        }}
      />
      <h1 className="title font-semibold text-2xl tracking-tight leading-snug">
        {post.metadata.title}
      </h1>
      {post.metadata.summary ? (
        <p className="mt-3 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {post.metadata.summary}
        </p>
      ) : null}
      <div className="flex justify-between items-center mt-2 mb-8 text-sm">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {formatDate(post.metadata.publishedAt, locale, 'long')}
        </p>
      </div>
      <article className="prose">
        <CustomMDX source={post.content} openLabel={t.posts.openFullScreen} />
      </article>
    </section>
  )
}
