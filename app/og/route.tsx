import { ImageResponse } from 'next/og'
import { getBlogPosts } from 'app/blog/utils'
import { defaultLocale, isLocale } from 'app/i18n/config'

// The share image. The URL only picks a post. The words always come from this repo.
export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const lang = params.get('lang')
  const locale = isLocale(lang) ? lang : defaultLocale
  const slug = params.get('post')
  const post = getBlogPosts(locale).find((p) => p.slug === slug)

  const title = post ? post.metadata.title : 'Yoon Lee'
  const byline = post ? 'Yoon Lee · Operations Analyst' : 'Operations Analyst'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          backgroundColor: '#fafafa',
          color: '#171717',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: post ? 76 : 112,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            // Korean: break between words, not inside them.
            wordBreak: 'keep-all',
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #d4d4d4',
            paddingTop: '32px',
            fontSize: 36,
            color: '#525252',
          }}
        >
          <div style={{ display: 'flex' }}>{byline}</div>
          <div style={{ display: 'flex' }}>yoonlee.dev</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
