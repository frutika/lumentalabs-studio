import Image from 'next/image';
import Link from 'next/link';
import ClosingCta from '../ClosingCta';
import JsonLd from '../JsonLd';
import { getDict, localePath } from '../../../content';
import { breadcrumbSchema, faqSchema, softwareSchema } from '../../../content/schema';
import {
  businessApp,
  businessCopy,
  businessName,
  businessPath,
  businessPlans,
  businessSignup,
} from '../../../content/lumenta-business';
import styles from './LumentaBusiness.module.css';

const icons = {
  document: 'M6 22h12a2 2 0 0 0 2-2V8l-6-6H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Zm8-20v6h6M8 13h8m-8 4h6',
  inbox: 'M3 13 6 5h12l3 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0h5l2 3h4l2-3h5',
  folder: 'M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 4h18',
  check: 'M5 12l4 4L19 6',
  review: 'M8 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2M8 3v3h8V3H8Zm0 11 2.5 2.5L16 11',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 5v14m-6-6 6 6 6-6',
};

function Icon({ name }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

const featureIcons = ['document', 'inbox', 'folder', 'review'];
const mediaDirectory = '/media/work/lumenta-business';
const promoTracks = [
  { language: 'hr', label: 'Hrvatski', kind: 'captions' },
  { language: 'en', label: 'English', kind: 'subtitles' },
  { language: 'de', label: 'Deutsch', kind: 'subtitles' },
];

const screenshots = {
  hero: { file: 'ai-document-review', width: 1920, height: 1080 },
  documents: { file: 'business-documents', width: 1920, height: 1080 },
  invoices: { file: 'incoming-einvoices', width: 1920, height: 1080 },
  action: { file: 'suggested-action', width: 1920, height: 760 },
  mobile: { file: 'mobile-document', width: 390, height: 950 },
};

function ProductScreenshot({ screen, copy }) {
  const { file, width, height } = screenshots[screen];
  const { alt, caption } = copy[screen];
  const src = `${mediaDirectory}/${file}.webp`;
  const hero = screen === 'hero';

  return (
    <figure className={`${styles.screenshot}${screen === 'mobile' ? ` ${styles.mobileScreenshot}` : ''}`}>
      <a href={src} aria-label={`${copy.open} — ${caption}`}>
        <Image src={src} alt={alt} width={width} height={height} preload={hero} loading={hero ? undefined : 'lazy'} unoptimized />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function LumentaBusiness({ lang, item }) {
  const c = businessCopy[lang];
  const dict = getDict(lang);
  const contact = localePath(lang, '/contact');
  const signupButton = <a className="btn" href={businessSignup}>{c.signup}<Icon name="arrow" /></a>;
  const faq = c.faq.map(([q, a]) => ({ q, a }));

  return (
    <div className={styles.page}>
      <JsonLd data={breadcrumbSchema(lang, [
        { name: dict.workPage.eyebrow, path: '/work' },
        { name: businessName, path: businessPath },
      ])} />
      <JsonLd data={softwareSchema(lang, businessPath, item, businessPlans.map((plan) => ({
        name: c.plans[plan.key][0], price: plan.price,
      })))} />
      <JsonLd data={faqSchema(lang, businessPath, faq)} />

      <header className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <p className={styles.brand}>{businessName} <span>— {c.former}</span></p>
            <h1>{c.headline[0]} <em>{c.headline[1]}</em></h1>
            <p className={`lede ${styles.intro}`}>{c.intro}</p>
            <div className="btn-row">
              {signupButton}
              <a className="btn ghost" href="#demo">{c.watch}<Icon name="down" /></a>
            </div>
          </div>

          <ProductScreenshot screen="hero" copy={c.screens} />
        </div>
      </header>

      <section className={styles.problem} aria-labelledby="business-problem">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="business-problem">{c.problem.title}</h2>
            <p>{c.problem.body}</p>
          </div>
          <ul className={styles.problemList} role="list">
            {c.problem.examples.map((example) => (
              <li key={example}><Icon name="arrow" />{example}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demo" className={styles.demo} aria-labelledby="business-demo">
        <div className={`wrap ${styles.demoContent}`}>
          <h2 id="business-demo">{c.demoTitle}</h2>
          <p>{c.demoIntro}</p>
          <p id="business-video-language" className={styles.videoLanguage}>{c.videoLanguage}</p>
          <video
            className={styles.video}
            aria-labelledby="business-demo"
            aria-describedby="business-video-language"
            width={1920}
            height={1080}
            controls
            playsInline
            preload="none"
            poster={`${mediaDirectory}/${screenshots.hero.file}.webp`}
          >
            <source src={`${mediaDirectory}/lumenta-business-promo-hr-final-web.mp4`} type="video/mp4" />
            {promoTracks.map(({ language, label, kind }) => (
              <track key={language} kind={kind} srcLang={language} label={label} default={language === lang} src={`${mediaDirectory}/lumenta-business-promo-${language}.vtt`} />
            ))}
            {c.videoFallback}
          </video>
        </div>
      </section>

      <section aria-labelledby="business-features">
        <div className="wrap">
          <h2 id="business-features">{c.featuresTitle}</h2>
          <div className={styles.featureGrid}>
            {c.features.map(([title, body], index) => (
              <article className="card" key={title}>
                <span className={styles.iconBox}><Icon name={featureIcons[index]} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className={styles.screenshotGrid}>
            <ProductScreenshot screen="documents" copy={c.screens} />
            <ProductScreenshot screen="invoices" copy={c.screens} />
          </div>
          <div className={styles.detailScreens}>
            <ProductScreenshot screen="action" copy={c.screens} />
            <ProductScreenshot screen="mobile" copy={c.screens} />
          </div>
        </div>
      </section>

      <section className={styles.stepsSection} aria-labelledby="business-steps">
        <div className="wrap">
          <h2 id="business-steps">{c.stepsTitle}</h2>
          <ol className={styles.steps} role="list">
            {c.steps.map(([title, body]) => (
              <li key={title}><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="business-audience">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="business-audience">{c.audienceTitle}</h2>
            <p>{c.audienceBody}</p>
          </div>
          <ul className={styles.audience} role="list">
            {c.audience.map((label) => <li key={label}>{label}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.pricing} aria-labelledby="business-pricing">
        <div className="wrap">
          <h2 id="business-pricing">{c.pricingTitle}</h2>
          <p className="section-lede">{c.pricingIntro}</p>
          <div className={styles.planGrid}>
            {businessPlans.map((plan) => {
              const [name, description, label] = c.plans[plan.key];
              const [documents, pages, users, storage] = c.limits;
              return (
                <article className={`card ${styles.plan}${plan.recommended ? ` ${styles.recommended}` : ''}`} key={plan.key}>
                  <div className={styles.planHeader}>
                    <h3>{name}</h3>
                    {plan.recommended ? <span>{c.recommended}</span> : null}
                  </div>
                  <p>{description}</p>
                  <p className={styles.price}><strong>{plan.price} <span>EUR</span></strong> <span>{c.monthly}</span></p>
                  <ul className={styles.checkList} role="list">
                    {[`${plan.documents} ${documents}`, `${plan.pages} ${pages}`, `${plan.users} ${users[plan.users === 1 ? 0 : 1]}`, `${plan.storage} ${storage}`].map((limit) => (
                      <li key={limit}><Icon name="check" />{limit}</li>
                    ))}
                  </ul>
                  <a className={`btn${plan.recommended ? '' : ' ghost'}`} href={businessSignup}>{label}<Icon name="arrow" /></a>
                </article>
              );
            })}
          </div>
          <div className={styles.billingDetails}>
            <p className={styles.billing}>{c.billingNote} <a href={`${businessApp}/uvjeti`} hrefLang="hr">{c.terms}</a></p>
            <a className="btn ghost" href={`${businessApp}/pricing`}>{c.pricingDetails}<Icon name="arrow" /></a>
          </div>
        </div>
      </section>

      <section className={styles.trust} aria-labelledby="business-trust">
        <div className={`wrap ${styles.split}`}>
          <h2 id="business-trust">{c.trustTitle}</h2>
          <ul className={styles.checkList} role="list">
            {c.trust.map((fact) => <li key={fact}><Icon name="check" />{fact}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="business-faq">
        <div className={`wrap ${styles.split}`}>
          <h2 id="business-faq">{c.faqTitle}</h2>
          <div className={styles.faq}>
            {faq.map(({ q, a }) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title={c.closing}>
        {signupButton}
        <Link className="btn ghost" href={contact}>{c.requestDemo}</Link>
      </ClosingCta>
    </div>
  );
}
