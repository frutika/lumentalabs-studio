import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { ogFonts } from '../../../../components/OgCard';
import { ogCoverArt } from '../../../../components/OgCover';
import { allPosts, postFor, postLang, getDict, DEFAULT_LOCALE } from '../../../../../content';
import { site } from '../../../../../site.config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${site.name} blog`;

// Same set the page route builds: one image per post, under its own prefix.
const includeDrafts = process.env.LUMENTA_BLOG_PREVIEW === '1';

export function generateStaticParams() {
  return allPosts({ includeDrafts })
    .filter((post) => postLang(post) !== DEFAULT_LOCALE)
    .map((post) => ({ lang: postLang(post), slug: post.slug }));
}

export default async function Image({ params }) {
  const { lang, slug } = await params;
  const post = postFor(slug, { includeDrafts });
  if (!post || postLang(post) !== lang || lang === DEFAULT_LOCALE) notFound();
  const title = post.title;
  const eyebrow = `${site.name} — ${getDict(lang).blogPage.eyebrow}`;

  const art = await ogCoverArt(post);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#0C0B0A',
          padding: '56px 64px',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 6, background: '#F0A35E' }} />
          <span style={{ display: 'flex', color: '#A8A398', fontSize: 22, letterSpacing: 1 }}>
            {eyebrow}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 26,
            fontSize: 52,
            fontWeight: 600,
            color: '#F3F0E8',
            lineHeight: 1.16,
            letterSpacing: -1.2,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            flex: 1,
            marginTop: 34,
            borderRadius: 16,
            border: '1px solid #2A2723',
            background: '#141311',
            overflow: 'hidden',
          }}
        >
          {art}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
