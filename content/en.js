const en = {
  code: 'en',
  label: 'English',
  htmlLang: 'en',

  nav: { services: 'Services', work: 'Work', blog: 'Blog', contact: 'Contact' },

  meta: {
    siteDescription:
      'A digital studio building web platforms, AI tools and automations. Products that launch, get used, and grow — without unnecessary complication.',
    siteTitle: 'Lumenta Labs — Web platforms, AI tools, automation.',
    ogLocale: 'en_US',
  },

  /**
   * Title and description per page. See the note in hr.js — every page but the
   * blog posts used to inherit meta.siteDescription.
   */
  pageMeta: {
    about: {
      title: 'About',
      description:
        'A digital studio run by Denis Šehić: twelve years building digital products, the last six in AI and automation. The person who writes your quote also writes the code.',
    },
    home: {
      // See the note in hr.js — the template does not reach this segment.
      title: 'A digital studio for web, AI and automation — Lumenta Labs',
      description:
        'We build web platforms, AI tools and automations that hold up in production. Twelve of our own products, one team from data model to monitoring.',
    },
    services: {
      title: 'Development and AI automation services',
      description:
        'Six problems we solve: websites, custom applications, process automation, systems integration, AI solutions, and maintenance with monitoring.',
    },
    work: {
      title: 'Products we have built',
      description:
        'Five live products we built and maintain — Bezmaske, Lumenta AI, The Dog Habit, UnmaskedWords and DocuFlow AI — plus Narrator, our multilingual video narration tool.',
    },
    contact: {
      title: 'Contact',
      description:
        'Describe the problem, not the solution. We answer within 24 hours, by form or email. If we are not the right people for it, we will say so straight away.',
    },
    video: {
      description:
        'One production pass becomes narration, voicing, mix and captions for every market you sell in. A finished master per language, your picture untouched.',
    },
  },

  aboutPage: {
    eyebrow: 'About',
    h1: 'Who is behind Lumenta Labs',
    legalH2: 'Business details',
    labels: { address: 'Address', oib: 'Tax number (OIB)', mbo: 'Registration number (MBO)', email: 'Email', phone: 'Phone' },
    story: {
      h2: 'Who does this',
      paragraphs: [
        'I am Denis Šehić, and I am behind Lumenta Labs. I have been building digital products for twelve years, the last six specialising in AI and automation.',
        'You talk to me directly. The person who writes your quote also writes the code and takes it to production. No account manager relaying messages, no subcontractors abroad.',
        'I keep twelve of my own products in production. Eight of them make up the Lumenta AI platform, and the rest stand alone, such as DocuFlow, The Dog Habit, UnmaskedWords and BezMaske. Everything I offer clients went through them first. I do not sell anything I have not kept running myself.',
      ],
      cta: 'See what we have built →',
      stats: [
        ['12+', 'years in digital development'],
        ['6', 'years in AI and automation'],
        ['12', 'own products in production'],
      ],
      photoAlt: 'Denis Šehić',
    },
  },

  footer: {
    tagline: 'A digital studio for web, AI and automation.',
    studio: 'Studio',
    about: 'About',
    resources: 'Resources',
    contact: 'Contact',
    security: 'Security and data',
    privacy: 'Privacy',
    guides: 'Free guides (HR)',
    docuflowChannel: 'DocuFlow on WhatsApp (HR)',
    status: 'All systems normal',
    weight: 'This page: {kb} KB · loaded in {s} s',
  },

  a11y: {
    skip: 'Skip to main content',
    langNav: 'Language',
    mainNav: 'Main',
    footerNav: 'Footer',
    legalNav: 'Legal',
    newTab: 'opens in a new tab',
    breadcrumb: 'Breadcrumb',
  },

  notFound: {
    title: 'Page not found',
    eyebrow: '404',
    h1: 'That page is not here.',
    lede: 'The link may be old, or the address may have a typo in it. Everything the site does have is one click away.',
    home: 'Go to the home page',
    work: 'See what we have built',
  },

  home: {
    eyebrow: 'Digital studio',
    // The hero carries the terms buyers type into a search box: the line in
    // the h1 names the work, and the lede says in one sentence who we are, where
    // from and what we do, because that sentence is what search engines and AI
    // answers quote.
    h1: 'Web development, custom applications, AI automation.',
    lede: 'Lumenta Labs is a digital studio from Croatia that builds websites, online shops and custom applications, and automates business processes with AI. Products that launch, get used, and grow.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'See what we have built',

    wallH2: 'Every business eventually hits the same wall.',
    wallP:
      'The idea is clear. The plan is ready. But turning it into something real — something that actually runs — is where most projects stall. That gap is the whole reason we exist.',

    whatH2: 'What we do',
    whatLede:
      'Six things, done properly, by the same team that will still be there when they need changing. Automation is a task that runs by rules, integration is two systems exchanging data, and AI goes in where text has to be read or written.',

    quote: ['Not AI as a headline. ', 'AI as infrastructure', ' — built into the systems you already use, doing a specific job you can measure.'],

    proofH2: 'We don’t just recommend this. We run on it.',
    proofLede:
      'Everything we offer clients, we built and proved on our own projects first — the same architecture, the same pipelines, the same standards. All of them are live, and you can open any of them right now.',

    howH2: 'How we work',
    howLede:
      'No empty presentations. The shortest path between what you need and something running in production.',

    blogH2: 'From the write-ups',
    blogLede: 'Specific bugs and fixes from the products above, not generic advice.',
    blogCta: 'Read the blog',

    reelH2: 'The studio, in three minutes',
    reelLede: 'A short introduction to how we build.',
    reelPlay: 'Play the reel',
    reelNote: 'Nothing loads from YouTube until you press play',

    finalH2: 'Tell us what should exist.',
    finalLede: 'A clear agreement, a concrete delivery, a measurable result.',
    finalCta: 'Get in touch',

    // The wayfinder along the left edge on wide screens: where you are on a
    // long page. The keys are the section ids in Home.jsx.
    rail: {
      label: 'On this page',
      top: 'Top',
      proof: 'Figures',
      services: 'Services',
      cijene: 'Prices',
      stack: 'Products',
      work: 'Work',
      how: 'How we work',
      faq: 'Questions',
      contact: 'Contact',
    },

    // The questions a buyer and an AI search engine ask about the studio. Each
    // answer repeats something the site already states elsewhere; {services}
    // is filled from the service list, and the price answer from the same
    // figures as the Prices section.
    faq: {
      h2: 'Common questions',
      priceQ: 'How much does a website, an application or AI automation cost?',
      priceLead: 'Entry prices by service:',
      items: [
        {
          q: 'What is Lumenta Labs and what does it do?',
          a: 'Lumenta Labs is a digital studio based in Vir, Croatia. We build websites, online shops and custom applications, and bring automation and AI into business processes. Our services: {services}.',
        },
        {
          q: 'Who works on my project?',
          a: 'Denis Šehić, who runs the studio. Lumenta Labs is a one-person business: the person who writes your quote also writes the code and ships it to production. There are no account managers and no subcontractors.',
        },
        {
          q: 'How do you show that what you offer works?',
          a: 'With our own products. We keep twelve of our own products in production, among them Bezmaske, Lumenta AI, The Dog Habit, UnmaskedWords and DocuFlow AI. Everything we offer clients was built on them first, and the live ones can be opened right now.',
        },
        {
          q: 'What is the difference between automation, integration and an AI solution?',
          a: 'Automation is a task that runs by rules. Integration is two systems exchanging data on their own. AI comes in where text has to be read or written, such as descriptions for a whole catalogue or documents that process themselves.',
        },
        {
          q: 'Which languages do you work in?',
          a: 'English, Croatian and German. This site is published in all three.',
        },
      ],
    },
    // Redesign (2026-10). Everything below is chrome around the copy above:
    // the hero announcement, the labels and the illustrative mini-interfaces.
    announce: { tag: 'NEW', text: 'DocuFlow AI is live — Fiscalisation 2.0, handled' },
    wallLabel: 'The gap',
    quoteLabel: 'Practical AI',

    canvas: {
      label: 'Our products and the stack they share',
      project: 'lumenta-labs',
      env: 'production',
      // {live} and {internal} are counted from site.config, so the line can
      // never claim more than exists.
      status: '{live} live · {internal} internal',
      view: 'Architecture',
      stackTitle: 'Shared stack',
      stack: 'Next.js · PocketBase · n8n · AI pipelines',
      stackNote: 'same architecture, same standards',
      nodes: {
        bezmaske: 'company reviews · HR',
        unmaskedwords: 'anonymous platform',
        narrator: 'voice · subtitles · i18n',
        'lumenta-ai': 'e-commerce copywriting',
        'the-dog-habit': 'self-publishing · YouTube',
        'docuflow-ai': 'e-invoices · Fiscalisation 2.0',
      },
    },

    // Labels inside the small illustrations on the five service cards.
    serviceUi: {
      site: {
        rows: [
          ['Phone · tablet · desktop', '✓'],
          ['Google and AI search', '✓'],
          ['Tracking cookies', '0'],
        ],
      },
      flow: {
        head: 'process · weekly report',
        env: 'automatic',
        steps: [
          'Data pulled from three systems',
          'Report built from the template',
          'Sent to the team by email',
        ],
        ready: 'Done — no manual work',
      },
      sync: {
        head: 'Shop ⇄ accounting',
        status: 'in sync',
        rows: ['Orders', 'Stock', 'Invoices'],
      },
      deploy: {
        head: 'deploy · main',
        env: 'production',
        steps: ['Install dependencies', 'Build — Next.js', 'Prerender routes for crawlers'],
        ready: 'Ready — lumentalabs.studio',
      },
      generator: {
        product: 'Aurora Linen Throw',
        tone: 'tone: luxury',
        lang: 'lang: EN',
        output: 'Stone-washed linen that softens with every wash — a quiet layer of warmth for slow evenings',
      },
      content: {
        rows: ['Product pages', 'Category pages', 'Campaigns'],
        queued: 'queued',
      },
      monitor: { label: 'Monitored after launch', status: 'healthy' },
    },

    // ILLUSTRATION: the tasks and LUM-xx ids are an example of the shared
    // board, not a real project. Replace freely.
    board: {
      title: 'Your project',
      sub: 'shared board',
      note: 'visible to you, always',
      inProgress: 'In progress',
      done: 'Done',
      tasks: [
        { id: 'LUM-47', title: 'Redirect www → apex domain', tag: 'SEO', done: false, pct: 25 },
        { id: 'LUM-45', title: 'Lead form → n8n webhook → email', tag: 'Automation', done: false, pct: 75 },
        { id: 'LUM-41', title: 'SPF, DKIM and DMARC for the sending domain', tag: 'Email', done: true },
        { id: 'LUM-38', title: 'Move automation server to its own subdomain', tag: 'Infra', done: true },
        { id: 'LUM-33', title: 'Landing page for the free guides', tag: 'Web', done: true },
      ],
    },

    reelMeta: 'Reel · 3:40',

    // Redesign v2 (2026-10): the hero's claim, the ticker, the stack section
    // and the agent run. ILLUSTRATION: the agent run's figures and the
    // supplier are example data, and the panel says so.
    h1Big: ['Software that ', 'runs itself.'],
    marquee: ['Web platforms', 'AI agents', 'Document AI', 'Content at catalogue scale', 'Video localisation', 'Process automation', 'Architecture & maintenance'],
    stack: {
      label: 'Proof, not a pitch',
      h2: ['One stack.', 'Our own products', ' run on it.'],
      lede: 'Everything we offer clients, we built and proved on our own projects first — the same architecture, the same pipelines, the same standards.',
    },
    agent: {
      label: 'Example: an AI agent turning an incoming e-invoice into one proposed action',
      project: 'docuflow-ai',
      view: 'agent run',
      example: 'example data',
      running: 'running',
      context: 'Fiscalisation 2.0',
      inputLabel: 'Input',
      agentLabel: 'Agent',
      outputLabel: 'Proposed action',
      file: 'e-invoice.pdf',
      steps: [
        ['Received e-invoice from inbox', '0.3s'],
        ['Read the PDF — 2 pages', '1.9s'],
        ['Extracted supplier, OIB, line items, VAT', '1.2s'],
        ['Checked totals and duplicates', '0.4s'],
      ],
      current: 'Proposing an action…',
      liveTag: 'live',
      next: 'Waiting for one approval',
      action: {
        title: 'Book as expense',
        fields: [['Supplier', 'Primjer d.o.o.'], ['Amount', '€ 1,240.00'], ['VAT', '25 %'], ['Category', 'Office equipment']],
        approve: 'Approve',
        review: 'Review',
      },
      note: 'One click from a document to a booked expense. The agent does the reading; a person keeps the decision.',
    },
    tileSample: ['A slow-pour ritual in a glass. ', 'Steeped cold for eighteen hours'],
    proof: {
      label: 'Measured, not claimed',
      source: 'Source',
      items: [
        { value: '12,000', text: 'product descriptions in nine days, through Lumenta AI', slug: 'lumenta-ai' },
        { value: '0', text: 'AI calls spent on an incoming e-invoice in DocuFlow', slug: 'docuflow-ai' },
        { value: '5 days', text: 'from idea to Narrator, our multilingual narration tool', slug: 'narrator' },
        { value: '100+', text: 'languages Narrator can voice, with no new tool per language', slug: 'narrator' },
      ],
    },
  },

  servicesPage: {
    eyebrow: 'Services',
    h1: 'Six things, done properly.',
    lede: 'Not a menu of everything. The work we do often enough to be genuinely good at it.',
    deeper: 'How this works in detail →',
    closingH2: 'Which of these do you need?',
    closingLede:
      'If you are not sure, describe the problem instead of the solution. We will tell you honestly whether we are the right people for it.',
    closingCta: 'Get in touch',
  },

  /**
   * One page per service. See the note in hr.js — same structure, same reason,
   * and `path` is the English slug in the same shared cluster. No `video`
   * entry: /services/video already covers it properly.
   */
  serviceDetails: [
    {
      slug: 'websites',
      path: 'website-development',
      title: 'Website and online shop development',
      description: 'Websites and online shops that load instantly, work in several languages and are ready for Google and AI search. Clear prices and a written list of what is included.',
      h1: 'Website and online shop development',
      lede: 'Sites that bring enquiries rather than just existing. Fast on every screen, in your customers’ languages, and ready for search engines and AI assistants.',
      intro: [
        'A site that loads slowly and looks like everyone else’s loses the visitor before they read what you do. Most of that is technical, and most of it can be fixed.',
        'We design for your brand rather than from a template, and build so the site is fast, readable on a phone and prepared for Google. It is also prepared for AI assistants such as ChatGPT and Claude, which increasingly answer the question themselves instead of sending the visitor to a search result.',
        'This site is built the same way: no tracking cookies, three languages, and a plain-text version of every page for AI tools.',
      ],
      gets: [
        'Design fitted to your visual identity, not an off-the-shelf template',
        'A layout that works on phones, tablets and desktops',
        'Technical SEO, plus preparation for AI search (llms.txt and a Markdown version of every page)',
        'Your texts, images and a contact form put in place',
        'Cookie-free analytics — or Google Analytics and Search Console, if you want them',
        'A GDPR-compliant privacy notice and cookie notice',
      ],
      notFor: 'if you need a site by tomorrow at the lowest possible price, a site builder such as Wix or Squarespace will be faster and cheaper.',
      sections: [
        {
          h2: 'What is not included',
          paragraphs: [
            'So nothing on the invoice comes as a surprise: these are paid separately or supplied by you.',
          ],
          list: [
            'Domain and hosting — roughly €30 – €150 a year, depending on the provider',
            'Copywriting',
            'Professional photography',
            'Monthly maintenance — see technical maintenance and support',
          ],
        },
      ],
      pricing: {
        q: 'How much does a website cost?',
        bands: [
          {
            price: 'from €900',
            name: 'Landing page',
            body: 'One page with one goal: present a product, service or campaign and turn the visit into an enquiry.',
            examples: [
              'A new business or service that needs a serious first impression',
              'A campaign or product with its own address',
              'A restaurant, holiday rental or local service',
            ],
            boundary: 'As soon as you need more pages or languages, it is the next band.',
          },
          {
            price: '€1,800 – €4,000',
            name: 'Business website (5 – 10 pages)',
            body: 'A company site that has to bring in enquiries: services, references, blog and contact, in more than one language if needed.',
            examples: [
              'A small or mid-sized company whose site brings nothing in',
              'A service business that needs one page per service',
              'A site in two or three languages for foreign markets',
            ],
            boundary: '',
          },
          {
            price: 'from €3,500',
            name: 'Online shop',
            body: 'A shop with card payments, delivery and a catalogue you edit yourself.',
            examples: [
              'Selling products with card payments',
              'A catalogue with variants, stock and delivery options',
              'A shop with descriptions for the whole catalogue (with the descriptions package)',
            ],
            boundary: 'When the shop has to exchange data with accounting or a warehouse, that is systems integration and is quoted separately.',
          },
        ],
        min: 900,
      },
      faq: [
        {
          q: 'What if I already have a site?',
          a: 'We look at what works on it and what does not. Sometimes fixing speed and copy is enough; sometimes starting again is cheaper. We will tell you which.',
        },
        {
          q: 'What does preparing for AI search mean?',
          a: 'ChatGPT, Claude and Perplexity increasingly answer questions instead of Google. The site gives them a summary (llms.txt) and a clean text version of every page, so they can quote you accurately. This site does the same.',
        },
        {
          q: 'Is hosting included?',
          a: 'No. Domain and hosting are paid separately, roughly €30 – €150 a year. We will help you choose and set them up.',
        },
      ],
    },
    {
      slug: 'platforms',
      path: 'web-application-development',
      title: 'Custom web application development',
      description:
        'Custom web platforms built end to end — data model, interface, deployment and monitoring from one team. Built to survive production, not just a demo.',
      h1: 'Custom web application development',
      lede:
        'Platforms that take growth without a rewrite. The whole path from data model to production monitoring, owned by one team.',
      intro: [
        'Most projects do not fail at launch. They fail six months later, when a language, a market or a new product type has to go in and the foundation will not take it. The rebuild then costs more than the first version did.',
        'We build the whole path: data model, application, deployment, monitoring. You get a running system, not a prototype somebody still has to finish.',
        'The same approach keeps twelve of our own products in production. We do not sell an architecture we have not maintained ourselves.',
      ],
      gets: [
        'A platform that takes growth without a rewrite',
        'One party responsible for all of it — from database to domain',
        'A handover with documentation, so you are not locked to us',
      ],
      notFor: 'if you need a brochure site or an online shop, a custom application would cost more than it should — that is what website development is for.',
      pricing: {
        q: 'How much does a custom web application cost?',
        bands: [
          {
            price: '€6,000 – €12,000',
            name: 'A tool for one team',
            body: 'An application one team inside the company uses. It has a login, but no complex roles and no users from outside. One job, done properly.',
            examples: [
              'A job-sheet log the field team fills in from a phone',
              'A quoting tool that replaces a spreadsheet with ten tabs',
              'A view that joins data from two systems onto one screen',
            ],
            boundary: 'The moment roles and permissions or outside access are needed, it is the next band.',
          },
          {
            price: '€12,000 – €28,000',
            name: 'A platform with outside users',
            body: 'A system used by people outside your company too — clients, partners, suppliers. Roles and permissions, and data moving to and from other systems.',
            examples: [
              'A portal where clients follow the status of their orders',
              'A booking system with payment and confirmations',
              'An application that pulls from your ERP and writes back to it',
            ],
            boundary: 'This is where most of our projects sit.',
          },
          {
            price: 'from €28,000',
            name: 'The system the company runs on',
            body: 'When the application is not a helper but the place the work happens. Several kinds of user, changes in real time, integrations with more than one system.',
            examples: [
              'A platform with an access hierarchy and thousands of users',
              'Stock reconciled across several locations in real time',
              'A system joining ERP, CRM and billing into one flow',
            ],
            boundary: 'A project like this starts with a conversation about scope, not with a price.',
          },
        ],
        min: 6000,
      },
      faq: [
        {
          q: 'What does building a web application include?',
          a: 'Data model, application, deployment and monitoring. One party responsible for all of it — from database to domain — and a handover with documentation, so you are not locked to us.',
        },
        {
          q: 'Do you build brochure sites?',
          a: 'Yes, as a separate service with its own prices — see website development. A custom application is for systems that need more than a site.',
        },
        {
          q: 'What if we already have an application that does not work?',
          a: 'Describe what is wrong with it. We do take over existing systems, but first we look at whether repairing or rewriting is the better deal.',
        },
      ],
    },
    {
      slug: 'ai',
      path: 'ai-process-automation',
      title: 'AI process automation for business',
      description:
        'Automating the repetitive work inside the systems your team already uses. We start from a specific task and measure the hours it frees.',
      h1: 'AI process automation for business',
      lede:
        'Repetitive weekly work becomes a process. AI goes where it pays off, not where it sounds good.',
      intro: [
        'Somebody retypes data from one system into another every week. Somebody assembles a report that looks the same every month. That is not a people problem, it is a process problem.',
        'We start from a specific task and measure the hours it frees. Automation that cannot show a saving is not automation, it is a cost with a better name.',
        'The tool goes into the interface the team already opens every morning. Nothing new to learn.',
      ],
      gets: [
        'A process that runs without somebody pushing it every day',
        'A measurable saving in hours, agreed before we start',
        'A tool the team uses inside their existing interface, with nothing new to learn',
      ],
      notFor: 'if the process changes every month, fix the process first. Automating chaos gives you faster chaos.',
      pricing: {
        q: 'How much does AI process automation cost?',
        bands: [
          {
            price: '€3,500 – €8,000',
            name: 'One process',
            body: 'One task that repeats every week, automated end to end and measured before and after.',
            examples: [
              'Retyping data from one system into another',
              'A monthly report somebody assembles by hand',
              'Sorting inbox enquiries and drafting the replies',
            ],
            boundary: 'If you are not sure which task to start with, that is a half-hour conversation and it is free.',
          },
          {
            price: '€8,000 – €20,000',
            name: 'Several processes in your system',
            body: 'A handful of connected tasks, built into the interface the team already opens every morning. Nothing new to learn.',
            examples: [
              'Document handling from arrival through approval',
              'A CRM kept current from email and calls, with no manual entry',
              'Quotes prepared from data already in your system',
            ],
            boundary: '',
          },
          {
            price: 'from €20,000',
            name: 'A tool of your own',
            body: 'When nothing off the shelf exists, or none of it works the way you need, so yours gets built — and stays yours.',
            examples: [
              'An internal assistant over your own knowledge base and documents',
              'A tool the team uses daily that nobody else has',
            ],
            boundary: '',
          },
        ],
        min: 3500,
      },
      faq: [
        {
          q: 'How do we know the automation pays off?',
          a: 'The hours saved are agreed before we start. If a task does not free measurable time, we will tell you not to automate it.',
        },
        {
          q: 'Does the team have to learn a new tool?',
          a: 'No. The process runs inside the interface they already use.',
        },
        {
          q: 'When is automation a bad idea?',
          a: 'If the process changes every month, fix the process first. Automating chaos gives you faster chaos.',
        },
      ],
    },
    {
      slug: 'integrations',
      path: 'systems-integration',
      title: 'Business systems integration',
      description: 'Connecting your shop, accounting, CRM and warehouse so data is entered once and every other system picks it up on its own.',
      h1: 'Business systems integration',
      lede: 'Shop, accounting, CRM and stock that exchange data on their own. You enter it once.',
      intro: [
        'An order arrives in the shop, somebody types it into accounting, then adjusts stock by hand. Every retyped field is a place for an error and an hour that never shows up anywhere.',
        'We connect the systems you already use so data is entered once and the others pick it up — in one direction or both, with a record of every exchange so it is clear where something stuck.',
        'We do this on our own product every day: DocuFlow AI receives e-invoices automatically through a certified exchange provider, as structured data, with nobody typing anything in.',
      ],
      gets: [
        'Data entered once, not three times',
        'A record of every exchange, so you can see where something stuck',
        'An alert when a connection stops, before your customers notice',
      ],
      notFor: 'if a ready-made plug-in already connects the two systems, use it. We will tell you if one exists.',
      pricing: {
        q: 'How much does systems integration cost?',
        bands: [
          {
            price: 'from €1,500',
            name: 'One connection',
            body: 'Two systems exchanging one kind of data, through a ready API on both sides.',
            examples: [
              'Orders from the shop to the delivery service',
              'New customers from the shop into the CRM or newsletter',
              'Payment confirmations back into the order',
            ],
            boundary: 'If a ready-made plug-in already does it, we will tell you to use that instead.',
          },
          {
            price: '€3,500 – €8,000',
            name: 'Sync with ERP or accounting',
            body: 'Prices, stock, orders and invoices kept in step in both directions, with rules for whatever does not match.',
            examples: [
              'Stock and prices from the ERP into the shop',
              'Orders and invoices from the shop into accounting',
              'Incoming e-invoices from the exchange provider into your system',
            ],
            boundary: '',
          },
          {
            price: 'from €8,000',
            name: 'Several systems',
            body: 'One flow of data through several systems, with monitoring and a record of every exchange.',
            examples: [
              'Shop, ERP and billing in one flow',
              'Several sales channels sharing one stock',
            ],
            boundary: 'A project like this starts with a review of the systems you have, not with a price.',
          },
        ],
        min: 1500,
      },
      faq: [
        {
          q: 'What if one of the systems has no API?',
          a: 'Then we look for another route — file export and import, email, or an intermediary. If there is no reliable route, we will say so before quoting.',
        },
        {
          q: 'What happens when somebody changes their API?',
          a: 'The integration stops or starts making mistakes. That is why we recommend maintenance alongside it: monitoring catches the failure and we fix it before your customers notice.',
        },
        {
          q: 'What is the difference between integration and automation?',
          a: 'Integration connects two systems so they exchange data. Automation takes over a whole task somebody does by hand — it often includes an integration, but also rules, decisions and notifications.',
        },
      ],
    },
    {
      slug: 'n8n',
      path: 'n8n-automation',
      title: 'n8n automation: setup and workflows',
      description: 'Self-hosted n8n set up on your server and custom n8n workflows with error handling and monitoring. We run n8n ourselves, in production.',
      h1: 'n8n automation',
      lede: 'n8n on your own server, and workflows that run unattended: connecting the apps, AI models and data you already have.',
      intro: [
        'n8n is an open-source automation tool. It connects apps, databases and AI models into visual workflows, and it can be installed on your own server, so your data never leaves your infrastructure.',
        'A workflow put together in an afternoon works until something changes. When an API returns an error or data arrives in an unexpected shape, it quietly stops. So we build workflows with error handling, a record of every run and an alert when something gets stuck.',
        'We run n8n ourselves, self-hosted on our own server: workflows write and publish the articles on this site’s blog and send the free guides to people who ask for them.',
      ],
      gets: [
        'n8n on your server or in your n8n Cloud account, owned by you',
        'HTTPS and protected access to the editor',
        'Regular backups of workflows and data',
        'Workflows with error handling and alerts when something gets stuck',
        'A description of every workflow: what it does, where it reads from and where it writes',
      ],
      notFor: 'If a ready-made add-on in a tool you already use does the job, you do not need n8n. We will tell you before we quote.',
      sections: [
        {
          h2: 'Maintenance',
          paragraphs: [
            'n8n ships new versions often, and the apps it connects to change their APIs. Without maintenance a workflow stops sooner or later.',
            'Updates, monitoring and fixes are part of managed hosting and maintenance, as for the other systems we build.',
          ],
        },
      ],
      pricing: {
        q: 'How much does n8n automation cost?',
        bands: [
          {
            price: 'from €600',
            name: 'n8n setup',
            body: 'Self-hosted n8n on your server, with HTTPS, protected access and backups. Ready for the first workflows.',
            examples: [
              'A team that wants n8n but not the server work',
              'Moving from n8n Cloud to your own server',
              'Data that must not leave your infrastructure',
            ],
            boundary: 'The server or VPS is paid separately, usually €5 – 20 a month.',
          },
          {
            price: '€1,500 – 3,500',
            name: 'Custom workflow',
            body: 'One task automated end to end, with error handling and a description of how it works.',
            examples: [
              'Form enquiries into your CRM, with an automatic reply',
              'Product descriptions or posts written by AI, with your approval',
              'Shop orders into accounting or the courier',
            ],
            boundary: 'When the automation spans several processes or needs its own interface, it is AI process automation.',
          },
        ],
        min: 600,
      },
      faq: [
        {
          q: 'What is n8n?',
          a: 'An open-source automation tool that connects apps, databases and AI models into visual workflows. It runs in n8n Cloud or on your own server.',
        },
        {
          q: 'Self-hosted or n8n Cloud?',
          a: 'Self-hosted means your data stays with you and there is no licence fee for internal business use, but someone has to maintain the server. n8n Cloud has no server to maintain, but it is a monthly subscription. We recommend one or the other based on the number of workflows and how sensitive the data is.',
        },
        {
          q: 'n8n, Zapier or Make?',
          a: 'For a few simple connections, Zapier or Make are often enough and quicker to set up. n8n pays off when there are many runs, when data must not leave your infrastructure, or when a workflow needs logic the ready-made tools cannot handle.',
        },
      ],
    },
    {
      slug: 'ecommerce',
      path: 'ecommerce-content-automation',
      title: 'AI product descriptions for e-commerce',
      description:
        'Product descriptions generated across a whole catalogue, in your voice and in the language of the market you sell in. Approval before anything publishes.',
      h1: 'AI product descriptions at catalogue scale',
      lede:
        'Thousands of items with no descriptions — or with the supplier’s, which Google reads as duplicates. We set up the process that writes them across the catalogue.',
      intro: [
        'A catalogue grows faster than anyone can describe it. Descriptions copied from a supplier get treated as duplicate content, and machine translation shows on the first line. Both cost you positions.',
        'We set up a process that writes descriptions across the whole catalogue, in your voice and your terminology, in the language of the market you actually sell in — not translated afterwards.',
        'Nothing publishes without your approval. Review is part of the process, not an add-on.',
      ],
      gets: [
        'A whole catalogue covered in weeks, not months',
        'Copy that reads as one brand rather than a thousand unrelated AI paragraphs',
        'Review before publishing — nothing goes out without your approval',
      ],
      notFor: 'if you have a hundred items and a copywriter who can keep up, you do not need this.',
      // See the note in hr.js — the same three sections, aimed at the query.
      sections: [
        {
          h2: 'Per item, at a fraction of the market rate',
          paragraphs: [
            'Published Croatian rates for writing product descriptions run from €5 to €25 per description, depending on length and how much SEO work goes in. A thousand-item catalogue lands between €5,000 and €25,000 on that logic, and a three-thousand-item one between €15,000 and €75,000.',
            'We charge for setting the process up, then for each description. Setup (€490, including 20 trial descriptions you approve before anything else) pays for the work that takes as long for a hundred items as for five thousand: voice, terminology, rules and review. After that a description costs €2 up to the 500th, €1.20 up to the 2,000th and €0.80 beyond.',
          ],
          table: {
            head: ['Items', 'At market rate (€5 – €25 / description)', 'With us'],
            rows: [
              ['500', '€2,500 – €12,500', '€1,490'],
              ['1,000', '€5,000 – €25,000', '€2,090'],
              ['5,000', '€25,000 – €125,000', '€5,690'],
            ],
          },
          note: 'The prices in the table include setup. Each further language: €245 setup, descriptions at the same rates. For scale: 12,000 descriptions went through our own product Lumenta AI in nine days — not a client project, but a measure that your catalogue is almost certainly not too big for this.',
        },
        {
          h2: 'What supplier descriptions actually do',
          paragraphs: [
            'The received wisdom is that Google penalises duplicate content. It does not, and that is in their own documentation: \u201cit\u2019s not something that will cause a manual action\u201d. What Google does is worse than a penalty because it is silent — for the same content it picks one version to show and does not show the others. No message, no warning in Search Console; you are simply not there.',
            'What that means for you is that on your own product page you turn up with nothing of your own. The only thing left to compete on is price, and that is a contest won by whoever has the deepest pockets.',
            'Your own copy changes that at the root: the page carries text no other shop has, and starts ranking for the way your customers ask rather than the way a supplier wrote a catalogue.',
          ],
          // See the note in hr.js — this contradicts the consensus, so it is
          // sourced.
          sources: [
            { text: 'Google Search Central — SEO Starter Guide', href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
            { text: 'Google Search Central — canonical URLs', href: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' },
          ],
        },
        {
          h2: 'Written in the market’s language, not translated',
          paragraphs: [
            'A translation carries the sentence but not the query. A German buyer is not searching for a translation of a Croatian phrase — they search for what Germans actually type, which is often a different word, a different search volume and a different buying motive.',
            'So we write in the language of the market, with that market’s terminology and its searches, rather than pushing Croatian text through a translator. The same item can carry a different emphasis in Croatia and in Germany, because it is bought differently.',
            'The practical consequence: two language versions are not double the work, but they are not one job with a translation bolted on at the end either. So each language is priced as its own set of descriptions, at the same rates.',
          ],
        },
      ],
      pricing: {
        q: 'How much do generated product descriptions cost?',
        bands: [
          {
            price: '€490',
            name: 'Setting the process up',
            body: 'We set the process up on your voice and your terminology and write 20 trial descriptions on your own items. Only once you approve them do we run the rest of the catalogue. Every description comes with a title and meta description, and the catalogue with one round of revisions and a spreadsheet ready to import into your shop. Each further language: €245.',
            examples: [
              'A catalogue with no descriptions, or with the supplier’s',
              'A new product group that has to read like the existing ones',
            ],
            boundary: 'If you have a hundred items and a copywriter who can keep up, you do not need this.',
            // See the note in hr.js — where to go instead, not just a no.
            selfServe: {
              text: 'Smaller catalogue and happy to run it yourself? Lumenta AI is our own tool for writing descriptions — self-serve, with us out of the loop.',
              cta: 'Open Lumenta AI',
              href: 'https://lumenta.shop',
            },
          },
          {
            price: '€2 / description',
            name: 'Up to the 500th description',
            body: 'A 500-item catalogue in total, setup included: €1,490.',
            examples: [
              'A mid-sized catalogue that needs its own copy',
              'A new season or a new product category',
            ],
            boundary: '',
          },
          {
            price: '€1.20 / description',
            name: 'Descriptions 501 to 2,000',
            body: 'Once the process is set up, each further description costs less. 1,000 items in total: €2,090; 2,000 items: €3,290.',
            examples: [
              'A large catalogue across several categories',
              'The same catalogue in two markets',
            ],
            boundary: '',
          },
          {
            price: '€0.80 / description',
            name: 'Every description after the 2,000th',
            body: 'For large catalogues and several markets. 5,000 items in total: €5,690. Each language is written in that market’s language rather than translated afterwards.',
            examples: [
              'Thousands of items',
              'The same catalogue in several markets',
            ],
            boundary: '',
          },
        ],
        // Graduated, like a tax bracket, after a flat setup fee: the setup band
        // pays for the work that takes as long for a hundred items as for five
        // thousand (voice, terminology, rules, 20 trial descriptions), then each
        // description at the rate of its bracket. min is the setup fee, which is
        // also the smallest possible order; there is no max, the price is per item.
        min: 490,
      },
      faq: [
        {
          q: 'How long does a full catalogue take?',
          a: 'Catalogues get covered in weeks rather than months. The exact range depends on item count and how many languages — tell us both and we will estimate.',
        },
        {
          q: 'Will the descriptions read like generic AI text?',
          a: 'The process is set up on your voice and your terminology, so the catalogue reads as one brand rather than a thousand unrelated paragraphs.',
        },
        {
          q: 'We have about a hundred items — do we need this?',
          a: 'If you have a copywriter who can keep up, no. This solves a problem of scale.',
        },
      ],
    },
    {
      slug: 'architecture',
      path: 'managed-hosting-and-maintenance',
      title: 'Managed hosting and maintenance',
      description:
        'Architecture, interface and operations kept with one team. Backups, monitoring and updates included, with an agreed response time when something breaks.',
      h1: 'Managed hosting and maintenance',
      lede:
        'When design, code and hosting sit with three different parties, a fault turns into an argument about whose fault it is. Here there is one contact.',
      intro: [
        'When design, code and hosting sit with three different parties, a fault turns into an argument about whose fault it is. Meanwhile you are not working.',
        'Architecture, interface and operations stay with the same team. Backups, updates and monitoring are included, not a separate line on the invoice.',
        'We run the same monitoring and the same nightly backups on our own products. What we offer you already keeps ours up.',
      ],
      gets: [
        'One contact for everything, with an agreed response time',
        'Backups and monitoring that run when nobody is watching',
        'Updates before they turn into problems',
      ],
      notFor: 'if you have your own technical team, we take only the part you are missing — tell us which.',
      pricing: {
        q: 'How much does monthly maintenance cost?',
        bands: [
          {
            price: '€350 – €900 / mo',
            name: 'One application',
            body: 'Monitoring that runs when nobody is watching, nightly backups with integrity checks, updates before they turn into problems, and one contact when something stops.',
            examples: [
              'An application we built',
              'An existing system we take over after a review',
            ],
            boundary: 'This is not website maintenance. If you need WordPress plugins kept up to date, you will pay less elsewhere.',
          },
          {
            price: '€900 – €2,500 / mo',
            name: 'Several systems',
            body: 'A few applications or environments under the same watch, with an agreed response time and a plan for what happens when something falls over.',
            examples: [
              'Production and staging across several services',
              'Several applications sharing a database or a login',
            ],
            boundary: 'If you have your own technical team, we take only the part you are missing.',
          },
        ],
        min: 350,
        max: 2500,
        unit: 'MON',
      },
      faq: [
        {
          q: 'What does maintenance include?',
          a: 'Backups and monitoring that run when nobody is watching, updates before they become problems, and one contact with an agreed response time.',
        },
        {
          q: 'We have our own technical team — can you cover part of it?',
          a: 'Yes. We take the part you are missing — tell us which.',
        },
        {
          q: 'Will you take over an application your team did not build?',
          a: 'We will, after reviewing the existing system. If the state of it means maintenance makes no sense without work first, we will say so before we agree anything.',
        },
      ],
    },
  ],

  serviceDetailPage: {
    eyebrow: 'Service',
    readingH2: 'Written up from real work',
    pricingH2: 'What it costs',
    vatNote: 'All prices exclude VAT; we are currently not VAT-registered, so none is added to the invoice. The final quote depends on scope — the range is here so you know straight away whether we are in the same order of magnitude.',
    priceQ: 'What does it cost?',
    getsH2: 'What you get',
    notForH2: 'When this is not for you',
    faqH2: 'Common questions',
    sourcesLabel: 'Source',
    closingH2: 'Sound like your problem?',
    closingLede: 'Describe it in plain words. If we are not the right people for it, we will tell you — that answer is free.',
    closingCta: 'Get in touch',
    allServices: 'All services',
    otherH2: 'Other services',
  },

  workPage: {
    eyebrow: 'Work',
    h1: 'We run on what we sell.',
    lede:
      'Not client logos on a wall. Five products we built, deployed and still maintain — and every one of them is live right now. Open them and judge for yourself. The sixth is Narrator, the internal tool our video localisation runs on.',
    problem: 'The problem',
    built: 'What we built',
    lesson: 'Why it matters to you',
    visit: 'Visit',
    closingH2: 'Want something like this?',
    closingLede: 'Describe the problem and we will tell you what it takes.',
    closingCta: 'Get in touch',
    allWork: 'All work',
    shotAlt: 'Screenshot of the {name} homepage',
  },

  blogPage: {
    eyebrow: 'Blog',
    h1: 'What we learned building the things above.',
    lede:
      'Specific bugs, specific fixes, from the products we run ourselves — not generic advice rewritten to sound like a case study.',
    readMore: 'Read the write-up',
    backToAll: 'All posts',
    relatedH2: 'This came out of building',
    relatedCta: 'Read the case study',
    moreH2: 'Read next',
    serviceLabel: 'Related service:',
    closingH2: 'Have something like this to fix?',
    closingLede: 'Describe the problem and we will tell you what it takes.',
    closingCta: 'Get in touch',
    share: 'Share this post',
    shareCopied: 'Link copied',
    photo: 'Photo:',
  },

  contactPage: {
    eyebrow: 'Contact',
    h1: 'Tell us what should exist.',
    lede:
      'Describe the problem rather than the solution. If we are not the right people for it, we will say so — that answer is free and saves us both a month.',
    openMail: 'Open in mail app',
    copy: 'Copy address',
    copied: 'Copied',
    expectH2: 'What to expect',
    helpH2: 'What helps us answer quickly',
    help: [
      'What the thing is meant to do, in plain words',
      'Whether something already exists, and what is wrong with it',
      'Roughly when it needs to be live, and what happens if it is not',
      'A budget range — even a rough one saves a lot of guessing',
    ],
    form: {
      h2: 'Send an enquiry',
      name: 'Name',
      email: 'Email',
      message: 'What should the thing do?',
      messageHint: 'In plain words. If something already exists, say what is wrong with it.',
      submit: 'Send enquiry',
      sending: 'Sending…',
      okTitle: 'Received.',
      okBody: 'We reply within 24 hours.',
      failed: 'Sending failed.',
      // Keyed by the code the route returns, so the visitor reads the reason in
      // the language of the page they are on.
      errors: {
        rate_limited: 'Too quick. Wait half a minute and try again.',
        invalid_name: 'Please enter your name.',
        invalid_email: 'Please enter a valid email address.',
        message_too_long: 'The message is too long.',
        not_configured: 'The form is not working on our side right now.',
        save_failed: 'Saving failed.',
        send_failed: 'Sending failed. Please try again, or email us directly.',
      },
      mailFallback: 'Send from your mail client',
      mailPrefill: 'Rather use your own mail client? Open with the details filled in',
      honeypot: 'Do not fill in',
      subject: 'Enquiry from the website',
    },
  },

  // Entry prices for the home page and /services. The figures themselves are
  // not here: they come from serviceDetails[].pricing.min and videoPage.priceMin
  // through servicePriceFor(), so there is one number to change, not three.
  prices: {
    packagesLabel: 'Packages',
    from: 'from {price}',
    perMonth: '/ mo',
    label: 'Pricing',
    h2: 'What it costs',
    lede: 'Six services, six starting points. Each service page shows what falls into which range and where the next one begins.',
    more: 'Full pricing',
    cta: 'Ask for a quote',
  },

  videoPage: {
    // Page title, now that video is a package rather than a card of its own.
    title: 'Narrated video and localisation',
    // Lowest figure in pricing[] below, as a number for servicePriceFor().
    priceMin: 450,
    eyebrow: 'Services',
    pricingH2: 'What it costs',
    // See the note in hr.js — priced by language rather than by bundle.
    pricing: [
      {
        price: '€450 – €900',
        name: 'One film, one language',
        body: 'Script, voice, a mix under whatever audio the footage already carries, and captions in the format the destination accepts. Your picture is not re-encoded.',
      },
      {
        price: '+€150 – €300',
        name: 'Each additional language',
        body: 'The same film in one more market. The first pass carries the script and the mix, so every language after it costs considerably less.',
      },
      {
        price: 'from €1,800',
        name: 'Several films',
        body: 'A series of pieces or a whole library of footage, scoped.',
      },
    ],
    vatNote: 'All prices exclude VAT; we are currently not VAT-registered, so none is added to the invoice. The quote depends on runtime; additional languages are charged per language.',
    h1: 'One film. Every market you sell in.',
    lede:
      'Shooting again for each language is how video budgets die. We narrate what you already have, and produce a version for every market from a single pass.',
    cta: 'Talk to us about a film',

    gapH2: 'The part nobody solves',
    gapP: [
      'Most footage is not silent. It has music, or a presenter, or an interview — and that is exactly where automated voiceover tools fall apart. They assume empty audio and talk straight over whoever is already speaking.',
      'We detect where the source already carries a voice and place the narration around it. Your presenter is never spoken over. The music never buries the line. That is not a setting somebody remembered to tick; it is measured from the audio itself.',
    ],

    howH2: 'How it runs',
    howLede: 'Four stages, and you see output at each one rather than at the end.',
    steps: [
      ['The script', 'We write narration for the footage you already have, in the voice your brand actually uses. Length is worked backwards from the runtime, so nothing is rushed and nothing runs out of picture.'],
      ['The voice', 'Neural voices across more than a hundred language and regional variants, with control over pace, pitch and delivery. You hear candidates on your own footage before anything is finalised.'],
      ['The mix', 'The existing soundtrack is not thrown away. It ducks under the voice by a measured amount and comes back up in the gaps, so the film keeps its energy instead of turning into a slideshow with a voice on top.'],
      ['The delivery', 'A finished master per language, plus a caption file named the way each platform requires. No re-encoding of your picture unless you ask for burned-in titles.'],
    ],

    quote: ['The film on our homepage was made this way — ', 'script, voice, mix and captions', ', with tooling we built because nothing off the shelf did it properly.'],

    capsH2: 'Captions are not an afterthought',
    capsP: [
      'Most people meet your video with the sound off. Without captions the narration you paid for simply does not exist for them.',
      'Every delivery includes a caption file per language, named the way the destination requires — Facebook rejects the upload outright if the filename is wrong, which is the kind of detail that quietly costs a campaign its reach.',
    ],

    getH2: 'What you get',
    get: [
      'A finished master per language, picture untouched',
      'A caption file per language, in the format each platform accepts',
      'The narration script, so you own the words and can reuse them',
      'Timecodes, so a later edit does not mean starting over',
    ],

    closingH2: 'Have footage that could be working harder?',
    closingLede:
      'Send us what you have and which markets matter. We will tell you what it would take — and if it is not worth doing, we will say that instead.',
  },

  services: [
    {
      slug: 'websites',
      title: 'Websites and digital platforms',
      short: 'Sites and shops that load instantly, speak your customers’ language and are ready for Google and AI search.',
      body: [
        'Most small-business sites lose the visitor before the first sentence: slow, built on the same template as the competition, with an enquiry form nobody fills in.',
        'We build sites and shops that load at once on any screen, in the languages your customers use, and are technically prepared for Google and for the AI assistants that increasingly answer instead of it.',
        'What the price includes and what it does not is written down before we start — no surprises on the invoice.',
      ],
    },
    {
      slug: 'platforms',
      title: 'Custom application development',
      short: 'From idea to production — deployed, monitored, and ready for real users on day one.',
      body: [
        'Most projects do not fail at the idea. They fail in the stretch between a design that looks right and a system that survives its first hundred users.',
        'We build the whole path: data model, application, deployment, monitoring. Not a prototype that demos well and then collapses under a real catalogue.',
        'You get a running product, the repository it lives in, and a deployment you can watch — not a handover document describing one.',
      ],
    },
    {
      slug: 'ai',
      title: 'Business process automation',
      short: 'Repetitive weekly work taken over by a process — inside the systems your team already uses.',
      body: [
        'Somebody copies data from one system to another every week. Somebody builds the same report by hand every month. That is not a people problem; it is a process problem.',
        'We start from one specific task and measure how many hours it frees. AI goes in where it pays, not where it sounds good.',
        'The process lives in the tools your team already opens every morning. Nobody has to learn a new interface.',
      ],
    },
    {
      slug: 'integrations',
      title: 'Systems integration',
      short: 'Shop, accounting, CRM and stock exchanging data on their own, instead of somebody retyping it.',
      body: [
        'An order arrives in the shop, somebody types it into accounting, then adjusts stock by hand. Every retyped field is a place for an error and an hour nobody sees.',
        'We connect the systems you already use so data is entered once and the others pick it up — in one direction or both.',
        'When one side changes its API, the integration changes with it. That is what maintenance is for.',
      ],
    },
    {
      slug: 'ai-solutions',
      title: 'AI solutions and integrations',
      short: 'AI where reading and writing is the work: descriptions for a whole catalogue, narration in every language, documents that process themselves.',
      body: [
        'Thousands of products without descriptions, a video that speaks one language, PDFs somebody retypes by hand. These are the jobs where AI genuinely saves time, because the work is text and language.',
        'Each of them runs on our own products first: Lumenta AI writes descriptions, Narrator voices video, DocuFlow reads invoices.',
        'Approval before anything goes out always stays with you.',
      ],
      // Packages with their own pages and prices; this card is their umbrella.
      packages: [
        {
          slug: 'ecommerce',
          name: 'Product descriptions for your shop',
        },
        {
          slug: 'video',
          name: 'Video narration and localisation',
        },
      ],
    },
    {
      slug: 'architecture',
      title: 'Technical maintenance and support',
      short: 'Monitoring, backups and updates — and one contact when something stops.',
      body: [
        'Most of what goes wrong in a project goes wrong at a handover: between a designer and a developer, or between an agency and whoever it quietly outsourced to.',
        'We keep architecture, interface and operations with the same team, so there is no seam for things to fall through.',
        'That includes the unglamorous part — backups, updates, monitoring, and being reachable when something breaks.',
      ],
    },
  ],

  work: [
    {
      slug: 'bezmaske',
      kind: 'Live platform',
      short: 'A company review platform for Croatia and the region — and a lesson in making a client-rendered app rank.',
      problem:
        'A review platform lives or dies on search and on how its links look when someone shares them. Both are exactly what a client-rendered single-page app is worst at: crawlers and social scrapers get an empty shell.',
      built: [
        'Prerender layer in front of the SPA, serving crawlers a fully formed page with a correct per-page canonical',
        'Open Graph deduplication, so a shared link renders as the page itself rather than a generic site card',
        'Automated sitemap generation on a schedule as new content appears',
        'Nightly WAL-safe database backups with integrity checks, replicated off-site',
      ],
      lesson:
        'Plenty of teams can build a review site. Making one that search engines and social platforms treat as a real site — without rewriting it — is the part that takes experience.',
    },
    {
      slug: 'lumenta-ai',
      kind: 'Live product',
      short: 'AI copywriting for e-commerce — product descriptions and category pages at catalogue scale.',
      problem:
        'Online shops need thousands of descriptions that sound like the brand rather than like a generic model, in a language most tools handle badly.',
      built: [
        'Generation pipeline that holds brand voice and terminology across an entire catalogue',
        'Output written for the market the shop actually sells into, not translated after the fact',
        'Same stack we deploy for clients: Next.js front end with PocketBase behind it',
        'Beyond the catalogue, tools for everyday posting — Instagram, Facebook, TikTok, YouTube, newsletters — in one place. They came from our own need: posting across several networks was eating hours, and the existing tools were scattered, each with its own subscription.',
        'Lumenta Motion: paste a finished TikTok script, or fill in a few fields instead, and get a rendered MP4 ready to post.',
      ],
      lesson:
        'Everything we learned here about running generation at scale — cost control, caching, quality checks — is what we bring to a client pipeline.',
    },
    {
      slug: 'the-dog-habit',
      kind: 'Live publication',
      short: 'A publication that researches, writes and illustrates itself — and publishes to a YouTube channel on the same schedule.',
      problem:
        'Content sites die from inconsistency. Publishing weekly by hand is a job; publishing weekly for a year is a different job entirely — and the moment you stop, the traffic goes with it.',
      built: [
        'End-to-end pipeline: research, drafting, image generation, publishing',
        'Short-form video generated and posted to its own YouTube channel on a schedule',
        'Runs unattended — nobody opens an editor to keep it going',
        'Every stage is inspectable, so a weak output is traceable rather than mysterious',
      ],
      lesson:
        'This is the proof that content automation survives contact with reality: a real audience, on a real schedule, across a blog and a video channel at once.',
    },
    {
      slug: 'unmaskedwords',
      kind: 'Live platform',
      short: 'An anonymous platform for the things people do not sign their name to.',
      problem:
        'Anonymity is easy to offer and hard to actually deliver. The engineering is mostly in deciding what you refuse to store.',
      built: [
        'Designed so there is little to leak in the first place',
        'Shares infrastructure with our other projects without sharing their data',
        'Runs on the same server we operate and back up ourselves',
      ],
      lesson:
        'Taught us how to run several independent products off one carefully managed server — the kind of decision that keeps a client budget sane.',
    },
    {
      slug: 'docuflow-ai',
      kind: 'Live product',
      short:
        'Incoming documents for small businesses in the era of Croatia\'s Fiscalisation 2.0 — e-invoices arrive on their own, while AI reads PDFs, scans and photos and turns them into an action with one approval.',
      problem:
        'We started following Croatia\'s Fiscalisation 2.0 while nobody yet knew quite how it would work or why it was being introduced. Digging deeper, we noticed what the announcements left out: mandatory e-invoicing does not mean the end of paper. A small business still receives PDFs, photographed receipts, scans and cash slips — only now alongside e-invoices. Two worlds, and no tool for both.',
      built: [
        'E-invoices arrive automatically through a certified access point (ePoslovanje or doku.hr). The data is already structured, so no AI processing is spent on it.',
        'Everything else — PDF, scan, photo — is read by AI (Claude), which extracts amounts, due dates, IBAN and tax ID into structured, reviewable data.',
        'An action engine that suggests the next step — a payment reminder, an accounting task — and only sends it once a person approves it, with a real email behind every approved reminder',
        'Per-call AI cost tracking built in from day one, so the product knows its own margins before its first customer does',
        'A security pass most teams skip entirely: an audit of every database function that runs with elevated privileges, closing grants nobody remembered were open',
      ],
      result: [
        'A real e-invoice was sent through the access point\'s test environment, fetched and shown in the app — without a single AI call. "E-invoices at no AI processing cost" is measured, not assumed.',
        'AI extraction was measured on real photographed and scanned Croatian receipts and payment slips. Uncertain IBAN and tax-ID digits are settled by checksums (mod-97, mod 11-10), not guesswork.',
        'In production, the whole product in Croatian',
      ],
      lesson:
        'The AI call that reads a document is the easy half. The part that earns trust is everything around it — the review step nothing skips, the cost you can account for, the access you can prove is locked down. And a clear boundary: DocuFlow deliberately does not fiscalise receipt of invoices, because that is the access point\'s legal role. It points the user through that step rather than pretending to take it over.',
    },
    {
      slug: 'narrator',
      kind: 'Internal tool',
      title: 'Narrator — one video, more than a hundred languages',
      short: 'Our own tool for multilingual video narration — timing, music, subtitles and translation in a single pass.',
      problem:
        'Our Lumenta Labs promo videos needed narration in several languages. We could have paid a studio for each language or subscribed to a TTS service. Instead we built our own tool — in five days.',
      built: [
        'Narration on Azure Neural TTS, placed around the parts where the original video already speaks — the tool finds them itself',
        'Music is automatically ducked under the voice',
        'Subtitles are exported in a format YouTube and Facebook accept',
        'Translated versions in one click, with brand names left untouched',
        'More than a hundred languages available — a new language needs neither a new tool nor a new voice actor',
      ],
      result: [
        'The same promo video got narration in four languages: English, German, Croatian and Dutch',
        'Built in five days and in daily use since',
        'It narrates our own promo videos and the films and videos we make for clients',
      ],
      lesson:
        'The expensive part of localisation is not the voice but everything around it: timing, music, subtitles, brand names. Automate that and a new language stops being a project and becomes a click. It is what our video localisation service runs on — you get a version for every market, not a new project for every language.',
      closingLink: { path: '/services/video', label: 'Video localisation service' },
    },
  ],

  pillars: [
    ['Direct', 'No middlemen, no account managers relaying your questions to someone else.'],
    ['Concrete', 'A clear agreement and a defined delivery, not a presentation about one.'],
    ['Measurable', 'You know what is being built, what it costs, and when it ships.'],
  ],
};

export default en;
