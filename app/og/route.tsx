import { ImageResponse } from 'next/og'
import { getBlogPosts } from 'app/blog/utils'
import { defaultLocale, isLocale } from 'app/i18n/config'

// The URL only picks a post. The words always come from this repo.
export function GET(request: Request) {
  let params = new URL(request.url).searchParams
  let lang = params.get('lang')
  let slug = params.get('post')
  let post = getBlogPosts(isLocale(lang) ? lang : defaultLocale).find(
    (post) => post.slug === slug
  )
  let title = post ? post.metadata.title : 'Yoon Lee · Operations Analyst'

  return new ImageResponse(
    (
      <div tw="flex flex-col w-full h-full items-center justify-center bg-white">
        <div tw="flex flex-col md:flex-row w-full py-12 px-4 md:items-center justify-between p-8">
          <h2 tw="flex flex-col text-4xl font-bold tracking-tight text-left">
            {title}
          </h2>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
