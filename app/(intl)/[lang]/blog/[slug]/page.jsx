import { notFound } from 'next/navigation';
import BlogPost from '../../../../components/pages/BlogPost';
import { metaFor, allPosts, postFor, postLang, DEFAULT_LOCALE } from '../../../../../content';

// A post is built under exactly one prefix: its own language's. Asking for a
// Croatian post under /de, or an English one under /hr, is a 404 rather than a
// duplicate of the same article at a second URL.
const includeDrafts = process.env.LUMENTA_BLOG_PREVIEW === '1';

export function generateStaticParams() {
  return allPosts({ includeDrafts })
    .filter((post) => postLang(post) !== DEFAULT_LOCALE)
    .map((post) => ({ lang: postLang(post), slug: post.slug }));
}

function postIn(lang, slug) {
  const post = postFor(slug, { includeDrafts });
  return post && postLang(post) === lang && lang !== DEFAULT_LOCALE ? post : null;
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = postIn(lang, slug);
  if (!post) return {};
  const meta = metaFor(lang, `/blog/${slug}`, {
    title: post.seoTitle || post.title,
    description: post.description,
    ogType: 'article',
    paths: post.date ? undefined : { [lang]: `/blog/${slug}` },
    fileImage: !post.image?.alt,
  });
  if (post.image?.alt) {
    const { src, width, height, alt } = post.image;
    meta.title = { absolute: post.seoTitle || post.title };
    meta.openGraph.images = [{ url: src, width, height, alt }];
    meta.twitter.images = [{ url: src, alt }];
  }
  if (!post.date) meta.robots = { index: false, follow: false };
  return meta;
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const post = postIn(lang, slug);
  if (!post) notFound();
  return <BlogPost lang={lang} slug={slug} selectedPost={post} />;
}
