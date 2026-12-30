import Image from 'next/image';
import Link from 'next/link';
import styles from './BlogPost.module.css';
import JsonLd from '../JsonLd';
import PostCover, { PhotoCredit } from '../PostCover';
import ShareButton from '../ShareButton';
import ClosingCta from '../ClosingCta';
import { fitStyle } from '../text';
import {
  getDict,
  localePath,
  morePostsFor,
  postFor,
  relatedWorkFor,
  serviceDetailByKey,
  serviceDetailPath,
  urlFor,
} from '../../../content';
import { articleSchema, breadcrumbSchema } from '../../../content/schema';

export default function BlogPost({ lang, slug, selectedPost }) {
  const d = getDict(lang);
  const post = selectedPost || postFor(slug);
  const related = relatedWorkFor(lang, post);
  const more = morePostsFor(lang, post);
  const service = post.services?.length ? serviceDetailByKey(lang, post.services[0]) : null;
  const p = (path) => localePath(lang, path);
  const path = `/blog/${slug}`;
  const url = urlFor(lang, path);

  return (
    <>
      <JsonLd data={articleSchema(lang, post, path)} />
      <JsonLd
        data={breadcrumbSchema(lang, [
          { name: d.blogPage.eyebrow, path: '/blog' },
          { name: post.title, path },
        ])}
      />

      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">
            <Link href={p('/blog')}>{d.blogPage.eyebrow}</Link>
          </p>
          <h1 className="page-title post-title-h1" style={fitStyle(post.title)}>{post.title}</h1>
          <p className="lede">{post.subheading || post.description}</p>
          <div className="post-meta">
            {post.date ? (
              <time dateTime={post.date}>{formatDate(post.date, d.htmlLang)}</time>
            ) : <span className="stamp">Nacrt za pregled</span>}
            <span className="post-tags">
              {post.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </span>
            {post.date ? <ShareButton url={url} title={post.title} label={d.blogPage.share} copiedLabel={d.blogPage.shareCopied} /> : null}
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          {post.image?.caption ? (
            <figure className={`${styles.figure} ${styles.cover}`}>
              <a href={post.image.src} aria-label={`Povećaj snimku — ${post.image.alt}`}>
                <PostCover post={post} className="post-cover" sizes="(max-width: 1100px) 100vw, 1040px" priority />
              </a>
              <figcaption><strong>Ogledni podaci.</strong> {post.image.caption}</figcaption>
            </figure>
          ) : <PostCover post={post} className="post-cover" sizes="(max-width: 1100px) 100vw, 1040px" priority />}
          <PhotoCredit post={post} label={d.blogPage.photo || 'Photo:'} />
          <div className={`prose${post.subheading ? ` ${styles.guide}` : ''}`}>
            {post.body.map((block, i) => <Block key={i} block={block} />)}
          </div>

          {related ? (
            <p className="see-also">
              {d.blogPage.relatedH2}{' '}
              <Link href={p(`/work/${related.slug}`)}>{related.name}</Link> —{' '}
              <Link href={p(`/work/${related.slug}`)}>{d.blogPage.relatedCta} ↗</Link>
            </p>
          ) : null}

          {service ? (
            <p className="see-also">
              {d.blogPage.serviceLabel}{' '}
              <Link href={p(serviceDetailPath(lang, service.slug))}>{service.h1}</Link>
            </p>
          ) : null}
        </div>
      </section>

      {more.length ? (
        <section>
          <div className="wrap">
            <div className="h-head">
              <h2>{d.blogPage.moreH2}</h2>
              <Link className="more-link" href={p('/blog')}>{d.blogPage.backToAll} <span aria-hidden="true">→</span></Link>
            </div>
            <ul className="link-cards">
              {more.map((x) => (
                <li key={x.slug}>
                  <Link href={p(`/blog/${x.slug}`)}>
                    <span className="link-card-title">{x.title}</span>
                    {x.description ? <span className="link-card-text">{x.description}</span> : null}
                    <span className="link-card-more" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ClosingCta title={d.blogPage.closingH2} lede={d.blogPage.closingLede}>
        <Link className="btn" href={p('/contact')}>{d.blogPage.closingCta} <span aria-hidden="true">→</span></Link>
        <Link className="btn ghost" href={p('/blog')}>{d.blogPage.backToAll}</Link>
      </ClosingCta>
    </>
  );
}

function Block({ block }) {
  if (block.h2) return <h2 id={block.id}>{block.h2}</h2>;
  if (block.contents) return (
    <nav className={styles.contents} aria-label="Sadržaj vodiča">
      <ul>{block.contents.map(({ href, text }) => <li key={href}><a href={href}>{text}</a></li>)}</ul>
    </nav>
  );
  if (block.steps) return (
    <ol className={styles.steps} aria-label="Tijek pripreme mjesečnog paketa">
      {block.steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  );
  if (block.image) {
    const { src, alt, width, height, caption } = block.image;
    return (
      <figure className={styles.figure}>
        <a href={src} aria-label={`Povećaj snimku — ${alt}`}>
          <Image src={src} width={width} height={height} alt={alt} unoptimized />
        </a>
        <figcaption><strong>Ogledni podaci.</strong> {caption}</figcaption>
      </figure>
    );
  }
  if (block.table) return (
    <table className={styles.planTable} aria-label="Cijene planova i mjesečni AI limiti">
      <thead><tr>{block.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
      <tbody>{block.table.rows.map(([plan, ...values]) => (
        <tr key={plan}>
          <th scope="row">{plan}</th>
          {values.map((value, index) => <td key={block.table.headers[index + 1]}>{value}</td>)}
        </tr>
      ))}</tbody>
    </table>
  );
  if (block.faq) return (
    <div className={styles.faq}>
      {block.faq.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
    </div>
  );
  if (block.cta) return (
    <div className={styles.ctas}>
      {block.cta.map(({ href, text }, index) => <Link key={href} href={href} className={index === 0 ? 'btn' : 'btn ghost'}>{text}</Link>)}
    </div>
  );
  // Where to go next, for posts that compare options: a reader who has just
  // picked one should not have to hunt for it. Internal paths get Link; full
  // URLs leave the site and say so. Partner (referral) links set sponsored: true
  // so they carry rel="sponsored", and disclose it in their note.
  if (block.links) {
    return (
      <ul className="ticks">
        {block.links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith('/') ? (
              <Link href={l.href}>{l.text}</Link>
            ) : (
              <a href={l.href} target="_blank" rel={l.sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}>
                {l.text} <span aria-hidden="true">↗</span>
              </a>
            )}
            {l.note ? <> — {l.note}</> : null}
          </li>
        ))}
      </ul>
    );
  }
  if (block.p) return <p>{block.p}</p>;
  if (block.quote) return <blockquote><p>{block.quote}</p></blockquote>;
  if (block.ul) {
    return (
      <ul>
        {block.ul.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    );
  }
  if (block.code) {
    return (
      <pre>
        <code className={`lang-${block.code}`}>{block.text}</code>
      </pre>
    );
  }
  return null;
}

function formatDate(iso, locale) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
