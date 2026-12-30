import Image from 'next/image';
import BlogCover from './BlogCover';

// Posts published by the n8n workflow (content/blog-auto.json) carry a photo
// (Unsplash, downloaded into public/media/blog/<slug>.jpg at 1200x675, so the
// visitor never talks to a third party). Hand-written posts keep their diagram.
export default function PostCover({ post, className = '', sizes, priority = false }) {
  if (!post.image?.src) return <BlogCover variant={post.cover} title={post.title} className={className} />;
  return (
    <div className={`cover-photo ${className}`}>
      <Image src={post.image.src} alt={post.image.alt || ''} fill sizes={sizes} preload={priority} unoptimized={Boolean(post.image.alt)} />
    </div>
  );
}

const UTM = 'utm_source=lumentalabs&utm_medium=referral';

// Unsplash asks for the photographer and Unsplash to be named and linked.
export function PhotoCredit({ post, label }) {
  const c = post.image?.credit;
  if (!c?.name) return null;
  return (
    <p className="photo-credit">
      {label}{' '}
      <a href={`${c.url}?${UTM}`} target="_blank" rel="noopener noreferrer">{c.name}</a>
      {' / '}
      <a href={`https://unsplash.com/?${UTM}`} target="_blank" rel="noopener noreferrer">Unsplash</a>
    </p>
  );
}
