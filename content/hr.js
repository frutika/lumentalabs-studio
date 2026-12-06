const hr = {
  code: 'hr',
  label: 'Hrvatski',
  htmlLang: 'hr',

  nav: {
    services: 'Usluge',
    work: 'Radovi',
    blog: 'Blog',
    vodici: 'Vodiči',
    contact: 'Kontakt',
  },

  meta: {
    siteDescription:
      'Digitalni studio koji gradi web platforme, AI alate i automatizacije. Proizvodi koji se pokrenu, koriste i rastu — bez nepotrebne komplikacije.',
    siteTitle: 'Lumenta Labs — Web platforme, AI alati, automatizacija.',
    ogLocale: 'hr_HR',
  },

  /**
   * Title and description per page. Before this every page but the blog posts
   * inherited meta.siteDescription, so /usluge, /radovi, /kontakt and the video
   * page all showed the same sentence in Google — one description for five
   * different pages tells a searcher nothing about which one to open.
   */
  pageMeta: {
    about: {
      title: 'O nama',
      description:
        'Digitalni studio koji vodi Denis Šehić: dvanaest godina u digitalnim proizvodima, zadnjih šest u AI-u i automatizaciji. Isti čovjek piše ponudu i kod.',
    },
    home: {
      // The title template only reaches child segments, so the home page has
      // to carry the brand itself or it ships a title with no company in it.
      title: 'Izrada web stranica i AI automatizacija — Lumenta Labs',
      description:
        'Izrada web stranica, webshopova i aplikacija po mjeri te automatizacija poslovnih procesa. Dvanaest vlastitih proizvoda, isti tim od ideje do nadzora.',
    },
    services: {
      title: 'Izrada web stranica, aplikacija i AI rješenja',
      description:
        'Izrada web stranica i webshopova, aplikacije po mjeri, automatizacija poslovnih procesa, integracija sustava, AI rješenja i održavanje, uz jasne cijene.',
    },
    work: {
      title: 'Proizvodi koje smo izgradili',
      description:
        'Pet živih proizvoda koje smo izgradili i održavamo — Bezmaske, Lumenta AI, The Dog Habit, UnmaskedWords i DocuFlow AI — i Narrator, naš alat za višejezičnu naraciju videa.',
    },
    contact: {
      title: 'Kontakt',
      description:
        'Opišite problem, ne rješenje. Javljamo se u roku od 24 sata, formom ili e-mailom. Ako nismo pravi ljudi za to, reći ćemo vam odmah.',
    },
    video: {
      description:
        'Iz jedne produkcije radimo naraciju, sinkronizaciju, miks i titlove za svako tržište na kojem prodajete. Gotov master po jeziku, slika netaknuta.',
    },
    blog: {
      // No dash: the layout template appends " — Lumenta Labs" to this.
      title: 'Blog o AI automatizaciji, webu i cijenama',
      description:
        'Tekstovi o ponudi, cijenama i pozicioniranju digitalnog studija. Konkretni potezi i brojke s naših stranica, a ne prepričani savjeti.',
    },
  },

  aboutPage: {
    eyebrow: 'O nama',
    h1: 'Tko stoji iza Lumenta Labsa',
    legalH2: 'Podaci o obrtu',
    labels: { address: 'Adresa', oib: 'OIB', mbo: 'MBO', email: 'Email', phone: 'Mobitel' },
  },

  footer: {
    tagline: 'Digitalni studio za web, AI i automatizaciju.',
    studio: 'Studio',
    about: 'O nama',
    resources: 'Resursi',
    contact: 'Kontakt',
    security: 'Sigurnost i podaci',
    privacy: 'Privatnost',
    guides: 'Besplatni vodiči',
    docuflowChannel: 'DocuFlow na WhatsAppu',
    status: 'Svi sustavi rade normalno',
    weight: 'Ova stranica: {kb} KB · učitana za {s} s',
  },

  a11y: {
    skip: 'Prijeđi na glavni sadržaj',
    langNav: 'Jezik',
    mainNav: 'Glavna navigacija',
    footerNav: 'Podnožje',
    legalNav: 'Pravno',
    newTab: 'otvara se u novoj kartici',
    breadcrumb: 'Navigacijski trag',
  },

  notFound: {
    title: 'Stranica nije pronađena',
    eyebrow: '404',
    h1: 'Te stranice ovdje nema.',
    lede: 'Poveznica je možda stara ili se u adresu potkrala pogreška. Sve što na ovoj stranici postoji udaljeno je jedan klik.',
    home: 'Idi na naslovnicu',
    work: 'Pogledaj što smo izgradili',
  },

  home: {
    eyebrow: 'Digitalni studio',
    // Hero nosi pojmove koje kupci upisuju u tražilicu: retka u h1 ponavlja
    // naslov stranice, a uvod u jednoj rečenici kaže tko smo, odakle i što radimo,
    // jer tu rečenicu citiraju i tražilice i AI odgovori.
    h1: 'Izrada web stranica, aplikacija i AI automatizacija.',
    lede: 'Lumenta Labs je digitalni studio iz Hrvatske za izradu web stranica, webshopova i aplikacija po mjeri te AI automatizaciju poslovnih procesa. Gradimo proizvode koji se pokrenu, koriste i rastu.',
    ctaPrimary: 'Pokreni projekt',
    ctaSecondary: 'Pogledaj što smo izgradili',
    // Samo naslovnica: uvodni odlomak i gumbi u heroju te CTA u navigaciji na
    // naslovnici. Ostale hrvatske stranice zadržavaju ctaPrimary u navigaciji.
    heroLede: 'Izrađujemo web stranice, webshopove i aplikacije po mjeri te automatiziramo ručne poslove. Radimo s Vira, za klijente diljem Hrvatske.',
    heroCtaPrimary: 'Pošaljite upit',
    heroCtaSecondary: 'Pogledajte usluge',
    // Kompaktan primjer web platforme odmah nakon mjerljivih rezultata. Rečenica
    // se oslanja na work[bezmaske].built[0].
    featured: {
      slug: 'bezmaske',
      label: 'Primjer web platforme',
      text: 'Izradili smo platformu za recenzije poslodavaca u Hrvatskoj i regiji čije se stranice u Google pretrazi pojavljuju kao pravi sadržaj, a ne kao prazna ljuska.',
      cta: 'Pogledajte projekt',
    },

    wallH2: 'Svaka tvrtka prije ili kasnije udari u isti zid.',
    wallP:
      'Ideja je jasna, plan je spreman — ali između toga i platforme, AI alata ili automatizacije koja stvarno radi u produkciji, većina projekata stane. Najčešće nam se jave e-trgovine i tvrtke kojima treba proizvod veći od onoga što interni tim stigne izgraditi i održavati. Zbog tog jaza i postojimo.',

    whatH2: 'Što radimo',
    whatLede:
      'Šest usluga, od stranice do sustava na kojem posao stoji. Automatizacija je zadatak koji radi po pravilima, integracija su dva sustava koja razmjenjuju podatke, a AI ulazi tamo gdje treba čitati ili pisati tekst.',

    quote: ['AI nije naslov. ', 'AI je infrastruktura', ' — ugrađena u sustave koje već koristite, s poslom koji se može izmjeriti.'],
    quoteNote: 'U praksi: proces koji radi svaki dan, a ne demo koji radi jednom.',

    proofH2: 'Ovo ne preporučujemo. Na ovome radimo.',
    proofLede:
      'Sve što nudimo klijentima prvo smo izgradili i dokazali na vlastitim projektima — ista arhitektura, isti procesi, isti standardi. Sve je živo i možete ih otvoriti odmah.',

    howH2: 'Kako radimo',
    howLede:
      'Bez praznih prezentacija. Najkraći put između onoga što vam treba i nečega što radi u produkciji.',

    blogH2: 'Iz prve ruke',
    blogLede: 'Kako vodimo studio, po čemu naplaćujemo i što smo pogriješili — bez općenitih savjeta.',
    blogCta: 'Otvori blog',

    reelH2: 'Studio u tri minute',
    reelLede: 'Kratak uvod u to kako gradimo.',
    reelPlay: 'Pokreni video',
    reelNote: 'Ništa se s YouTubea ne učitava dok ne pritisnete play',

    finalH2: 'Recite nam što bi trebalo postojati.',
    finalLede: 'Jasan dogovor, konkretna isporuka, mjerljiv rezultat.',
    finalCta: 'Javite nam se',

    // Putokaz uz lijevi rub na širokim ekranima: gdje ste na dugoj stranici.
    // Ključevi su id-jevi sekcija u Home.jsx.
    rail: {
      label: 'Na ovoj stranici',
      top: 'Početak',
      proof: 'Brojke',
      services: 'Usluge',
      cijene: 'Cijene',
      stack: 'Proizvodi',
      work: 'Radovi',
      how: 'Kako radimo',
      faq: 'Pitanja',
      contact: 'Kontakt',
    },

    // Pitanja koja kupac i AI tražilica postavljaju o studiju. Svaki odgovor
    // ponavlja nešto što stranica već tvrdi drugdje; {services} se puni iz
    // popisa usluga, a odgovor o cijeni iz istih iznosa kao sekcija Cijene.
    faq: {
      h2: 'Česta pitanja',
      priceQ: 'Koliko košta izrada web stranice, aplikacije ili AI automatizacije?',
      priceLead: 'Početne cijene po usluzi:',
      items: [
        {
          q: 'Što je Lumenta Labs i čime se bavi?',
          a: 'Lumenta Labs je digitalni studio iz Vira u Hrvatskoj. Izrađujemo web stranice, webshopove i aplikacije po mjeri te uvodimo automatizaciju i AI u poslovne procese. Naše usluge: {services}.',
        },
        {
          q: 'Tko radi na mom projektu?',
          a: 'Denis Šehić, vlasnik studija. Lumenta Labs je obrt jedne osobe: isti čovjek koji vam piše ponudu piše i kod i diže ga u produkciju. Nema account managera ni podizvođača.',
        },
        {
          q: 'Čime dokazujete da ono što nudite radi?',
          a: 'Vlastitim proizvodima. U produkciji držimo dvanaest vlastitih proizvoda, među njima Bezmaske, Lumenta AI, The Dog Habit, UnmaskedWords i DocuFlow AI. Sve što nudimo klijentima prvo smo izgradili na njima, a žive proizvode možete otvoriti odmah.',
        },
        {
          q: 'Koja je razlika između automatizacije, integracije i AI rješenja?',
          a: 'Automatizacija je zadatak koji radi po pravilima. Integracija su dva sustava koja sama razmjenjuju podatke. AI ulazi tamo gdje treba čitati ili pisati tekst, na primjer opise proizvoda za cijeli katalog ili dokumente koji se sami obrade.',
        },
        {
          q: 'Na kojim jezicima radite?',
          a: 'Na hrvatskom, engleskom i njemačkom. Na ta tri jezika objavljena je i ova stranica.',
        },
      ],
    },
    // Redizajn (2026-10). Sve ispod je okvir oko teksta iznad: najava u
    // heroju, labele i ilustrativna mini-sučelja.
    announce: { tag: 'NOVO', text: 'DocuFlow AI je u produkciji — Fiskalizacija 2.0, riješeno' },
    wallLabel: 'Jaz',
    quoteLabel: 'Praktični AI',

    canvas: {
      label: 'Naši proizvodi i zajednički stack',
      project: 'lumenta-labs',
      env: 'produkcija',
      status: '{live} živih · {internal} interni',
      view: 'Arhitektura',
      stackTitle: 'Zajednički stack',
      stack: 'Next.js · PocketBase · n8n · AI pipelines',
      stackNote: 'ista arhitektura, isti standardi',
      nodes: {
        bezmaske: 'recenzije poslodavaca · HR',
        unmaskedwords: 'anonimna platforma',
        narrator: 'glas · titlovi · i18n',
        'lumenta-ai': 'copywriting za e-trgovinu',
        'the-dog-habit': 'samoobjavljivanje · YouTube',
        'docuflow-ai': 'eRačuni · Fiskalizacija 2.0',
      },
    },

    serviceUi: {
      site: {
        rows: [
          ['Mobitel · tablet · računalo', '✓'],
          ['Google i AI pretraživači', '✓'],
          ['Kolačići za praćenje', '0'],
        ],
      },
      flow: {
        head: 'proces · tjedni izvještaj',
        env: 'automatski',
        steps: [
          'Podaci preuzeti iz tri sustava',
          'Izvještaj složen po predlošku',
          'Poslan timu e-mailom',
        ],
        ready: 'Gotovo — bez ručnog rada',
      },
      sync: {
        head: 'Webshop ⇄ knjigovodstvo',
        status: 'usklađeno',
        rows: ['Narudžbe', 'Zalihe', 'Računi'],
      },
      deploy: {
        head: 'deploy · main',
        env: 'produkcija',
        steps: ['Instalacija ovisnosti', 'Build — Next.js', 'Prerender ruta za crawlere'],
        ready: 'Spremno — lumentalabs.studio',
      },
      generator: {
        product: 'Lanena deka Aurora',
        tone: 'ton: luksuzno',
        lang: 'jezik: HR',
        output: 'Kameno prani lan koji sa svakim pranjem postaje mekši — tihi sloj topline za spore večeri',
      },
      content: {
        rows: ['Stranice proizvoda', 'Stranice kategorija', 'Kampanje'],
        queued: 'u redu čekanja',
      },
      monitor: { label: 'Nadzor nakon lansiranja', status: 'ispravno' },
    },

    // ILUSTRACIJA: zadaci i oznake LUM-xx su primjer zajedničke ploče, ne
    // stvarni projekt. Slobodno zamijeniti.
    board: {
      title: 'Vaš projekt',
      sub: 'zajednička ploča',
      note: 'uvijek vam je vidljiva',
      inProgress: 'U tijeku',
      done: 'Gotovo',
      tasks: [
        { id: 'LUM-47', title: 'Preusmjeravanje www → glavna domena', tag: 'SEO', done: false, pct: 25 },
        { id: 'LUM-45', title: 'Forma za upite → n8n webhook → email', tag: 'Automatizacija', done: false, pct: 75 },
        { id: 'LUM-41', title: 'SPF, DKIM i DMARC za domenu pošiljatelja', tag: 'Email', done: true },
        { id: 'LUM-38', title: 'Server za automatizaciju na vlastitu poddomenu', tag: 'Infra', done: true },
        { id: 'LUM-33', title: 'Landing stranica za besplatne vodiče', tag: 'Web', done: true },
      ],
    },

    reelMeta: 'Video · 3:40',

    // Redizajn v2 (2026-10): tvrdnja u heroju, traka, sekcija sa stackom i
    // prikaz agenta. ILUSTRACIJA: iznosi i dobavljač u prikazu agenta su
    // primjer, i panel to piše.
    h1Big: ['Softver koji ', 'radi sam.'],
    marquee: ['Web platforme', 'AI agenti', 'AI za dokumente', 'Sadržaj za cijeli katalog', 'Lokalizacija videa', 'Automatizacija procesa', 'Arhitektura i održavanje'],
    stack: {
      label: 'Dokaz, ne prezentacija',
      h2: ['Jedan stack.', 'Naši vlastiti proizvodi', ' rade na njemu.'],
      lede: 'Sve što nudimo klijentima prvo smo izgradili i dokazali na vlastitim projektima — ista arhitektura, isti procesi, isti standardi.',
    },
    agent: {
      label: 'Primjer: AI agent pretvara pristigli e-račun u jednu predloženu radnju',
      project: 'docuflow-ai',
      view: 'izvođenje agenta',
      example: 'primjer podataka',
      running: 'radi',
      context: 'Fiskalizacija 2.0',
      inputLabel: 'Ulaz',
      agentLabel: 'Agent',
      outputLabel: 'Predložena radnja',
      file: 'e-račun.pdf',
      steps: [
        ['E-račun zaprimljen iz inboxa', '0,3 s'],
        ['PDF pročitan — 2 stranice', '1,9 s'],
        ['Izvučeni dobavljač, OIB, stavke i PDV', '1,2 s'],
        ['Provjereni iznosi i duplikati', '0,4 s'],
      ],
      current: 'Predlaže radnju…',
      liveTag: 'uživo',
      next: 'Čeka jedno odobrenje',
      action: {
        title: 'Proknjiži kao trošak',
        fields: [['Dobavljač', 'Primjer d.o.o.'], ['Iznos', '1.240,00 €'], ['PDV', '25 %'], ['Kategorija', 'Uredska oprema']],
        approve: 'Odobri',
        review: 'Pregledaj',
      },
      note: 'Jedan klik od dokumenta do proknjiženog troška. Agent čita, odluka ostaje čovjeku.',
    },
    tileSample: ['Ritual sporog uživanja u čaši. ', 'Hladno namakan osamnaest sati'],
    proof: {
      label: 'Izmjereno, ne obećano',
      source: 'Izvor',
      items: [
        { value: '12.000', text: 'opisa proizvoda u devet dana, kroz Lumenta AI', slug: 'lumenta-ai' },
        { value: '0', text: 'AI poziva potrošenih na pristigli e-račun u DocuFlowu', slug: 'docuflow-ai' },
        { value: '5 dana', text: 'od ideje do Narratora, našeg alata za višejezičnu naraciju', slug: 'narrator' },
        { value: '100+', text: 'jezika za koje Narrator radi naraciju, bez novog alata za svaki', slug: 'narrator' },
      ],
    },

    about: {
      h2: 'Tko ovo radi',
      paragraphs: [
        'Iza Lumenta Labsa stojim ja, Denis Šehić. Dvanaest godina gradim digitalne proizvode, zadnjih šest specijalizirano za AI i automatizaciju.',
        'Razgovarate izravno sa mnom. Isti čovjek koji vam piše ponudu piše i kod i diže ga u produkciju. Nema account managera koji prenosi poruke ni podizvođača u trećoj zemlji.',
        'U produkciji držim dvanaest vlastitih proizvoda. Osam ih čini platformu Lumenta AI, a ostali su samostalni, poput DocuFlowa, The Dog Habita, UnmaskedWordsa i BezMaske. Sve što nudim klijentima prvo je prošlo kroz njih. Ne prodajem ništa što nisam sam držao u zraku.',
      ],
      cta: 'Pogledajte što smo izgradili →',
      stats: [
        ['12+', 'godina u digitalnom razvoju'],
        ['6', 'godina u AI-u i automatizaciji'],
        ['12', 'vlastitih proizvoda u produkciji'],
      ],
      photoAlt: 'Denis Šehić',
    },
  },

  /**
   * The guides live on their own domain; the site points at them, never copies
   * them. Empty the href and both this section and the nav link disappear.
   */
  vodici: {
    eyebrow: 'Besplatno',
    h2: 'Tri vodiča o automatizaciji, napisana da ih primijenite sami.',
    lede:
      'Ono što inače postavljamo klijentima, razloženo korak po korak: opisi proizvoda, objave na mrežama i korisnička podrška. Bez pretplate i bez prodajnog razgovora.',
    items: [
      'Opisi proizvoda koji se generiraju sami, u tonu vaše trgovine',
      'Jedan sadržaj, objavljen na svakoj mreži u obliku koji ta mreža traži',
      'Podrška koja odgovara iz vaše baze znanja, umjesto da izmišlja',
    ],
    cta: 'Pogledajte vodiče',
    note: 'PDF-ovi su besplatni i dostupni odmah. Ako vam se ne isplati raditi to sami, znate gdje smo.',
    // Now an internal path: the guides are pages here. The PDF form stays on
    // the subdomain and is offered from each guide, so the mailing list keeps
    // growing without the content staying invisible.
    href: '/vodici',
    pdfHref: 'https://vodici.lumentalabs.studio',
  },

  vodiciPage: {
    eyebrow: 'Besplatno',
    // <title> only; the H1 below stays the long sentence.
    metaTitle: 'Besplatni vodiči za n8n i AI automatizaciju',
    h1: 'Tri vodiča o automatizaciji, napisana da ih primijenite sami',
    lede:
      'Ono što inače postavljamo klijentima, razloženo korak po korak. Cijeli sadržaj je ovdje, besplatno i bez upisivanja e-maila — PDF je samo pakirana verzija istoga.',
    read: 'Otvori vodič',
    closingH2: 'Ne isplati vam se raditi to sami?',
    closingLede: 'Iste ovakve automatizacije postavljamo po mjeri. Opišite što vam treba.',
    closingCta: 'Javite nam se',
  },

  // The Croatian blog is its own section, not a translation of the English one
  // — those are technical postmortems, these are about how the studio sells.
  // Same keys, because BlogPage and BlogPost render either language.
  blogPage: {
    eyebrow: 'Blog',
    h1: 'Što smo naučili vodeći studio.',
    lede:
      'Kako slažemo ponudu, po čemu naplaćujemo i gdje smo pogriješili — konkretno, s brojkama koje stvarno stoje na stranici.',
    readMore: 'Pročitaj tekst',
    backToAll: 'Svi tekstovi',
    relatedH2: 'Ovo je nastalo gradeći',
    relatedCta: 'Pogledajte projekt',
    moreH2: 'Pročitajte i',
    serviceLabel: 'Povezana usluga:',
    closingH2: 'Imate sličan problem?',
    closingLede: 'Opišite ga i reći ćemo vam što je potrebno.',
    closingCta: 'Javite nam se',
    share: 'Podijeli tekst',
    shareCopied: 'Poveznica kopirana',
    photo: 'Fotografija:',
  },

  vodicPage: {
    eyebrow: 'Vodič',
    allGuides: 'Svi vodiči',
    contents: 'Sadržaj',
    factsH2: 'Ukratko',
    pdfH2: 'Želite ovo kao PDF?',
    pdfText:
      'Sva tri vodiča šaljemo na e-mail, u obliku za ispis i dijeljenje. Isti sadržaj koji je ovdje — samo pakiran.',
    pdfCta: 'Pošaljite mi PDF-ove',
    toolH2: 'Ne želite postavljati ovo sami?',
    relatedH2: 'Radije da to odradimo mi?',
    relatedCta: 'Pogledajte uslugu',
    othersH2: 'Ostali vodiči',
  },

  servicesPage: {
    eyebrow: 'Usluge',
    h1: 'Izrada web stranica, aplikacija i automatizacija',
    lede: 'Šest problema koje rješavamo. Ako se prepoznate u nekom od njih, javite se. Ako ne, recite nam svoj — možda ga rješavamo, a nismo ga tako nazvali.',
    deeper: 'Kako to izgleda u detalje →',
    gets: 'Što dobivate',
    notFor: 'Kad ovo nije za vas:',
    closingH2: 'Što od ovoga vam treba?',
    closingLede:
      'Ako niste sigurni, opišite problem umjesto rješenja. Iskreno ćemo vam reći jesmo li mi pravi ljudi za to.',
    closingCta: 'Javite nam se',

    problems: [
      {
        slug: 'websites',
        title: 'Stranica postoji, ali ne donosi upite',
        paragraphs: [
          'Spora je, izgleda kao kod konkurencije, a obrazac za upit nitko ne ispunjava. Kupac je otišao prije nego što je pročitao što radite.',
          'Radimo stranice i webshopove koji se učitavaju odmah, rade na svakom zaslonu i na jeziku vaših kupaca, i tehnički su pripremljeni za Google i AI pretraživače. Bez kolačića i praćenja koje ne trebate.',
        ],
        gets: [
          'Stranicu koja se učitava odmah, i na mobitelu',
          'Tehničku pripremu za Google i AI pretraživače',
          'Jasan popis onoga što ulazi u cijenu, i onoga što ne ulazi',
        ],
        notFor: 'ako vam stranica treba za sutra i po najnižoj mogućoj cijeni, graditelji stranica poput Wixa ili Squarespacea bit će brži i jeftiniji.',
      },
      {
        slug: 'platforms',
        title: 'Trebate platformu koja neće trebati prepravku za godinu dana',
        paragraphs: [
          'Većina projekata ne propadne na lansiranju, nego šest mjeseci poslije — kad treba dodati jezik, tržište ili tip proizvoda, a temelj to ne podnosi.',
          'Preuzimamo cijeli put: podatkovni model, sučelje, deploy, nadzor. Vi dobivate sustav koji radi, ne prototip koji netko treba dovršiti.',
        ],
        gets: [
          'Platformu koja podnosi rast bez ponovnog pisanja',
          'Jednu odgovornu stranu za sve — od baze do domene',
          'Predaju s dokumentacijom, tako da niste zaključani uz nas',
        ],
        notFor: 'ako trebate prezentacijsku stranicu ili webshop, aplikacija po mjeri bila bi preskupa — za to je izrada web stranica.',
      },
      {
        slug: 'ai',
        title: 'Vaš tim gubi sate na posao koji stroj može odraditi',
        paragraphs: [
          'Netko svaki tjedan prepisuje podatke iz jednog sustava u drugi. Netko ručno slaže izvještaj koji izgleda isto svaki mjesec. To nije problem ljudi, nego procesa.',
          'Krećemo od konkretnog zadatka i mjerimo koliko sati oslobađa. AI ulazi tamo gdje se isplati, a ne tamo gdje dobro zvuči.',
        ],
        gets: [
          'Proces koji radi bez da ga netko gura svaki dan',
          'Mjerljivu uštedu sati, dogovorenu prije nego što počnemo',
          'Alat koji tim koristi unutar postojećeg sučelja, bez novog programa za učiti',
        ],
        notFor: 'ako se proces mijenja svaki mjesec, prvo ga treba posložiti. Automatizacija kaosa daje brži kaos.',
      },
      {
        slug: 'integrations',
        title: 'Isti podatak upisujete u tri sustava',
        paragraphs: [
          'Narudžba stigne u webshop, netko je prepiše u knjigovodstvo, pa ručno ažurira zalihe. Svaki prepisani podatak mjesto je za grešku i sat koji nitko ne vidi.',
          'Povezujemo sustave koje već koristite tako da podatak upišete jednom, a ostali ga preuzmu sami — u jednom smjeru ili u oba.',
        ],
        gets: [
          'Podatak koji se upisuje jednom, ne tri puta',
          'Zapis svake razmjene, pa se zna gdje je nešto zapelo',
          'Upozorenje kad veza stane, prije nego što to primijete kupci',
        ],
        notFor: 'ako oba sustava već povezuje gotov dodatak, uključite njega. Reći ćemo vam ako postoji.',
      },
      {
        slug: 'ai-solutions',
        title: 'Posao koji traži čitanje i pisanje, u opsegu koji nitko ne stigne',
        paragraphs: [
          'Tisuće artikala bez opisa, video koji govori samo jednim jezikom, PDF-ovi koje netko ručno prepisuje. To su poslovi u kojima AI stvarno štedi vrijeme, jer je posao tekst i jezik.',
          'Svako od tih rješenja prvo radi na našim proizvodima: Lumenta AI piše opise, Narrator radi naraciju videa, DocuFlow čita račune. Odobrenje prije objave uvijek ostaje kod vas.',
        ],
        gets: [
          'Opise proizvoda za cijeli katalog, u vašem tonu i na jeziku tržišta',
          'Video s naracijom i titlovima za svako tržište, iz jednog snimanja',
          'Kontrolu prije objave — ništa ne ide van bez vašeg odobrenja',
        ],
        notFor: 'ako AI ne štedi mjerljivo vrijeme ili novac, reći ćemo vam da ga ne uvodite.',
      },
      {
        slug: 'architecture',
        title: 'Nemate koga zvati kad nešto padne',
        paragraphs: [
          'Kad su dizajn, kod i hosting kod tri različite strane, kvar postane rasprava o tome tko je kriv.',
          'Arhitektura, sučelje i pogon ostaju kod jednog tima. Backupi, nadogradnje i nadzor su uključeni, ne dodatna stavka na računu.',
        ],
        gets: [
          'Jedan kontakt za sve, s dogovorenim vremenom odziva',
          'Backupe i nadzor koji rade i kad nitko ne gleda',
          'Nadogradnje prije nego što postanu problem',
        ],
        notFor: 'ako imate vlastiti tehnički tim, radimo samo dio koji vam nedostaje — recite koji.',
      },
    ],
  },

  /**
   * One page per service, because /usluge as a single page gives Google nothing
   * to rank: a visitor searching "izrada web aplikacija" needs a URL, a title
   * and an H1 that say those words. `path` is the localised slug — it differs
   * per language on purpose, and content/index.js maps between them so the
   * language switcher and hreflang still line up.
   *
   * `video` deliberately has no entry: /services/video already exists and is a
   * fuller page than anything generated here would be. Two pages competing for
   * the same query is the problem, not the fix.
   */
  serviceDetails: [
    {
      slug: 'websites',
      path: 'izrada-web-stranica',
      title: 'Izrada web stranica i webshopova, Zadar',
      description: 'Izrada web stranica i webshopova iz Vira kod Zadra, za cijelu Hrvatsku. Brze, na više jezika i spremne za Google i AI pretraživače. Jasne cijene.',
      h1: 'Izrada web stranica i webshopova',
      lede: 'Stranice koje donose upite, a ne samo postoje. Brze na svakom zaslonu, na jeziku vaših kupaca i spremne za tražilice i AI asistente.',
      intro: [
        'Stranica koja se sporo učitava i izgleda kao sve ostale gubi posjetitelja prije nego što pročita što radite. Većina toga je tehnička stvar, i većina se da popraviti.',
        'Dizajniramo za vaš brend, a ne iz predloška, i gradimo tako da je stranica brza, čitljiva na mobitelu i pripremljena za Google. Pripremljena je i za AI asistente poput ChatGPT-a i Claudea, koji sve češće sami odgovore na pitanje umjesto da posjetitelja pošalju na rezultat pretrage.',
        'Ova stranica izgrađena je na isti način: bez kolačića za praćenje, na tri jezika i s tekstualnom verzijom svake stranice za AI alate.',
        'Studio smo iz Vira kod Zadra. Radimo za klijente u Zadru i Zadarskoj županiji, u ostatku Hrvatske i u inozemstvu.',
      ],
      gets: [
        'Dizajn prilagođen vašem vizualnom identitetu, ne gotov predložak',
        'Prikaz prilagođen mobitelu, tabletu i računalu',
        'Tehničku SEO pripremu i pripremu za AI pretraživače (llms.txt i Markdown verzija svake stranice)',
        'Unos tekstova, slika i kontakt forme koje dostavite',
        'Analitiku bez kolačića — ili Google Analytics i Search Console, ako ih želite',
        'Pravila privatnosti i obavijest o kolačićima usklađene s GDPR-om',
      ],
      sections: [
        {
          h2: 'Što nije u cijeni',
          paragraphs: [
            'Da vas ništa ne iznenadi na računu: ovo se plaća zasebno ili ga dostavljate sami.',
          ],
          list: [
            'Domena i hosting — otprilike 30 – 150 € godišnje, ovisno o pružatelju',
            'Pisanje tekstova (copywriting)',
            'Profesionalno fotografiranje',
            'Mjesečno održavanje — pogledajte tehničko održavanje i podršku',
          ],
        },
      ],
      pricing: {
        q: 'Koliko košta izrada web stranice?',
        bands: [
          {
            price: 'od 900 €',
            name: 'Landing stranica',
            body: 'Jedna stranica s jednim ciljem: predstaviti proizvod, uslugu ili kampanju i od posjeta napraviti upit.',
            examples: [
              'Novi obrt ili usluga kojoj treba ozbiljan prvi dojam',
              'Kampanja ili proizvod s vlastitom adresom',
              'Restoran, apartman ili lokalna usluga',
            ],
            boundary: 'Čim zatreba više stranica ili jezika, riječ je o sljedećem pojasu.',
          },
          {
            price: '1.800 – 4.000 €',
            name: 'Poslovna stranica (5 – 10 stranica)',
            body: 'Stranica tvrtke koja treba donositi upite: usluge, reference, blog i kontakt, po potrebi na više jezika.',
            examples: [
              'Mala ili srednja tvrtka čija stranica ne donosi ništa',
              'Uslužna djelatnost kojoj treba stranica za svaku uslugu',
              'Stranica na dva ili tri jezika za strana tržišta',
            ],
            boundary: '',
          },
          {
            price: 'od 3.500 €',
            name: 'Webshop',
            body: 'Trgovina s plaćanjem karticama, dostavom i katalogom koji sami uređujete.',
            examples: [
              'Prodaja proizvoda s plaćanjem karticama',
              'Katalog s varijantama, zalihama i načinima dostave',
              'Webshop s opisima za cijeli katalog (uz paket opisa proizvoda)',
            ],
            boundary: 'Kad webshop treba razmjenjivati podatke s knjigovodstvom ili skladištem, to je integracija sustava i nudi se zasebno.',
          },
        ],
        min: 900,
      },
      faq: [
        {
          q: 'Što ako već imam stranicu?',
          a: 'Pogledamo što na njoj radi, a što ne. Ponekad je dovoljno popraviti brzinu i tekstove, a ponekad je jeftinije početi ispočetka. Reći ćemo vam što od toga.',
        },
        {
          q: 'Što znači priprema za AI pretraživače?',
          a: 'ChatGPT, Claude i Perplexity sve češće odgovaraju umjesto Googlea. Stranica im daje sažetak (llms.txt) i čistu tekstualnu verziju svake stranice, pa vas mogu točno citirati. Ova stranica radi isto.',
        },
        {
          q: 'Je li hosting uključen?',
          a: 'Nije. Domena i hosting plaćaju se zasebno, otprilike 30 – 150 € godišnje. Pomoći ćemo vam da ih odaberete i postavite.',
        },
      ],
    },
    {
      slug: 'platforms',
      path: 'izrada-web-aplikacija',
      title: 'Izrada web aplikacija po mjeri',
      description:
        'Izrada web aplikacija i platformi po mjeri — podatkovni model, sučelje, deploy i nadzor kod jednog tima. Radi u produkciji, ne samo na demou.',
      h1: 'Izrada web aplikacija po mjeri',
      lede:
        'Platforme koje podnose rast bez prepravke za godinu dana. Cijeli put od podatkovnog modela do nadzora u produkciji, kod jednog tima.',
      intro: [
        'Većina projekata ne propadne na lansiranju, nego šest mjeseci poslije — kad treba dodati jezik, tržište ili tip proizvoda, a temelj to ne podnosi. Prepravka tada košta više nego što je koštala prva verzija.',
        'Izrada web aplikacije kod nas znači cijeli put: podatkovni model, sučelje, deploy, nadzor. Vi dobivate sustav koji radi, ne prototip koji netko treba dovršiti.',
        'Isti pristup drži dvanaest naših vlastitih proizvoda u produkciji. Ne nudimo arhitekturu koju nismo sami održavali.',
      ],
      pricing: {
        q: 'Koliko košta izrada web aplikacije?',
        bands: [
          {
            price: '6.000 – 12.000 €',
            name: 'Alat za jedan tim',
            body: 'Aplikacija koju koristi jedan tim unutar firme. Ima prijavu, ali nema složene uloge ni korisnike izvan firme. Jedna namjena, odrađena do kraja.',
            examples: [
              'Evidencija radnih naloga koju terenski tim popunjava s mobitela',
              'Program za ponude koji zamjenjuje Excel s deset kartica',
              'Pregled koji spaja podatke iz dva sustava na jedan ekran',
            ],
            boundary: 'Čim zatrebaju uloge i ovlasti ili pristup ljudima izvan firme, riječ je o sljedećem pojasu.',
          },
          {
            price: '12.000 – 28.000 €',
            name: 'Platforma s vanjskim korisnicima',
            body: 'Sustav kojim se koriste i ljudi izvan vaše firme — klijenti, partneri, dobavljači. Uloge i ovlasti, i razmjena podataka s tuđim sustavima.',
            examples: [
              'Portal na kojem klijenti prate status svojih naloga',
              'Sustav rezervacija s naplatom i potvrdama',
              'Aplikacija koja podatke vuče iz vašeg ERP-a i vraća ih natrag',
            ],
            boundary: 'Ovdje je najviše naših projekata.',
          },
          {
            price: 'od 28.000 €',
            name: 'Sustav na kojem firma radi',
            body: 'Kad aplikacija nije pomoćni alat, nego mjesto na kojem se posao odvija. Više tipova korisnika, promjene u stvarnom vremenu, integracije s više sustava.',
            examples: [
              'Platforma s hijerarhijom pristupa i tisućama korisnika',
              'Usklađivanje zaliha između više lokacija u stvarnom vremenu',
              'Sustav koji spaja ERP, CRM i naplatu u jedan tok',
            ],
            boundary: 'Ovakav projekt uvijek počinje razgovorom o opsegu, ne cijenom.',
          },
        ],
        min: 6000,
      },
      faq: [
        {
          q: 'Što sve ulazi u izradu web aplikacije?',
          a: 'Podatkovni model, aplikacija, deploy i nadzor. Jedna odgovorna strana za sve — od baze do domene — i predaja s dokumentacijom, tako da niste zaključani uz nas.',
        },
        {
          q: 'Radite li i prezentacijske web stranice?',
          a: 'Radimo, kao zasebnu uslugu s vlastitim cijenama — pogledajte izradu web stranica. Aplikacija po mjeri je za sustave koji trebaju više od stranice.',
        },
        {
          q: 'Što ako već imamo aplikaciju koja ne valja?',
          a: 'Opišite što s njom ne valja. Preuzimanje postojećeg sustava radimo, ali prvo pogledamo isplati li se popravljati ili pisati ispočetka.',
        },
      ],
    },
    {
      slug: 'ai',
      path: 'ai-automatizacija-poslovanja',
      title: 'AI automatizacija poslovnih procesa',
      description:
        'AI automatizacija ručnih procesa u sustavima koje tim već koristi. Krećemo od konkretnog zadatka i mjerimo koliko sati oslobađa.',
      h1: 'AI automatizacija poslovnih procesa',
      lede:
        'Ručni posao koji se ponavlja svaki tjedan preuzima proces. AI ulazi tamo gdje se isplati, a ne tamo gdje dobro zvuči.',
      intro: [
        'Netko svaki tjedan prepisuje podatke iz jednog sustava u drugi. Netko ručno slaže izvještaj koji izgleda isto svaki mjesec. To nije problem ljudi, nego procesa.',
        'Krećemo od konkretnog zadatka i mjerimo koliko sati oslobađa. Automatizacija koja ne može pokazati uštedu nije automatizacija, nego trošak s boljim imenom.',
        'Alat ulazi u sučelje koje tim već otvara svako jutro. Nema novog programa za učiti.',
      ],
      pricing: {
        q: 'Koliko košta AI automatizacija procesa?',
        bands: [
          {
            price: '3.500 – 8.000 €',
            name: 'Jedan proces',
            body: 'Jedan zadatak koji se ponavlja svaki tjedan, automatiziran od početka do kraja i izmjeren prije i poslije.',
            examples: [
              'Prepisivanje podataka iz jednog sustava u drugi',
              'Mjesečni izvještaj koji netko slaže ručno',
              'Razvrstavanje upita iz inboxa i priprema odgovora',
            ],
            boundary: 'Ako niste sigurni koji zadatak prvi, to je razgovor od pola sata i besplatan je.',
          },
          {
            price: '8.000 – 20.000 €',
            name: 'Više procesa u vašem sustavu',
            body: 'Nekoliko povezanih zadataka, ugrađenih u sučelje koje tim već otvara svako jutro. Nema novog programa za učiti.',
            examples: [
              'Obrada dokumenata od zaprimanja do odobrenja',
              'Dopunjavanje CRM-a iz e-maila i poziva, bez ručnog unosa',
              'Priprema ponuda iz podataka koje već imate u sustavu',
            ],
            boundary: '',
          },
          {
            price: 'od 20.000 €',
            name: 'Vlastiti alat',
            body: 'Kad gotovo rješenje ne postoji ili ne radi kako vama treba, pa se gradi vaš — i ostaje vaš.',
            examples: [
              'Interni asistent nad vašom bazom znanja i dokumentima',
              'Alat koji tim koristi svaki dan i koji nitko drugi nema',
            ],
            boundary: '',
          },
        ],
        min: 3500,
      },
      faq: [
        {
          q: 'Kako znamo da se automatizacija isplati?',
          a: 'Uštedu sati dogovorimo prije nego što počnemo. Ako zadatak ne oslobađa mjerljivo vrijeme, reći ćemo vam da ga ne automatizirate.',
        },
        {
          q: 'Mora li tim učiti novi alat?',
          a: 'Ne. Proces ulazi unutar postojećeg sučelja koje već koriste.',
        },
        {
          q: 'Kad automatizacija nije dobra ideja?',
          a: 'Ako se proces mijenja svaki mjesec, prvo ga treba posložiti. Automatizacija kaosa daje brži kaos.',
        },
      ],
    },
    {
      slug: 'integrations',
      path: 'integracija-sustava',
      title: 'Integracija poslovnih sustava',
      description: 'Povezivanje webshopa, knjigovodstva, CRM-a i skladišta tako da podatak upišete jednom, a ostali sustavi ga preuzmu sami.',
      h1: 'Integracija poslovnih sustava',
      lede: 'Webshop, knjigovodstvo, CRM i skladište koji sami razmjenjuju podatke. Podatak upisujete jednom.',
      intro: [
        'Narudžba stigne u webshop, netko je prepiše u knjigovodstvo, pa ručno ažurira zalihe. Svaki prepisani podatak mjesto je za grešku i sat koji se nigdje ne vidi.',
        'Povezujemo sustave koje već koristite tako da podatak upišete jednom, a ostali ga preuzmu sami — u jednom smjeru ili u oba, sa zapisom svake razmjene, pa se zna gdje je nešto zapelo.',
        'Na vlastitom proizvodu to radimo svaki dan: DocuFlow AI eRačune preuzima automatski preko certificiranog informacijskog posrednika, kao strukturirane podatke, bez ičijeg ručnog unosa.',
      ],
      pricing: {
        q: 'Koliko košta integracija sustava?',
        bands: [
          {
            price: 'od 1.500 €',
            name: 'Jedna veza',
            body: 'Dva sustava koja razmjenjuju jednu vrstu podataka, preko gotovog API-ja s obje strane.',
            examples: [
              'Narudžbe iz webshopa u dostavnu službu',
              'Novi kupci iz webshopa u CRM ili newsletter',
              'Potvrde plaćanja natrag u narudžbu',
            ],
            boundary: 'Ako to već radi gotov dodatak, reći ćemo vam da uključite njega.',
          },
          {
            price: '3.500 – 8.000 €',
            name: 'Sinkronizacija s ERP-om ili knjigovodstvom',
            body: 'Cijene, zalihe, narudžbe i računi koji se usklađuju u oba smjera, s pravilima za ono što se ne slaže.',
            examples: [
              'Zalihe i cijene iz ERP-a u webshop',
              'Narudžbe i računi iz webshopa u knjigovodstvo',
              'Ulazni eRačuni od posrednika u vaš sustav',
            ],
            boundary: '',
          },
          {
            price: 'od 8.000 €',
            name: 'Više sustava',
            body: 'Jedan tok podataka kroz nekoliko sustava, s nadzorom i zapisom svake razmjene.',
            examples: [
              'Webshop, ERP i naplata u jednom toku',
              'Više prodajnih kanala sa zajedničkim zalihama',
            ],
            boundary: 'Ovakav projekt počinje pregledom sustava koje imate, ne cijenom.',
          },
        ],
        min: 1500,
      },
      faq: [
        {
          q: 'Što ako jedan od sustava nema API?',
          a: 'Tada tražimo drugi put — izvoz i uvoz datoteka, e-mail ili posrednika. Ako pouzdanog puta nema, reći ćemo vam prije ponude.',
        },
        {
          q: 'Što kad netko promijeni svoj API?',
          a: 'Integracija tada stane ili počne griješiti. Zato uz nju preporučujemo održavanje: nadzor primijeti kvar, a mi ga popravimo prije nego što ga primijete kupci.',
        },
        {
          q: 'Koja je razlika između integracije i automatizacije?',
          a: 'Integracija povezuje dva sustava da razmjenjuju podatke. Automatizacija preuzima cijeli zadatak koji netko radi ručno — često uključuje integraciju, ali i pravila, odluke i obavijesti.',
        },
      ],
    },
    {
      slug: 'n8n',
      path: 'n8n-automatizacija',
      title: 'n8n automatizacija: postavljanje i workflowi',
      description: 'Postavljanje self-hosted n8n-a na vaš server i izrada n8n workflowa po mjeri, s obradom grešaka i nadzorom. n8n koristimo i sami, u produkciji.',
      h1: 'n8n automatizacija',
      lede: 'n8n na vašem serveru i workflowi koji rade bez nadzora: povezuju aplikacije, AI modele i podatke koje već imate.',
      intro: [
        'n8n je alat otvorenog koda za automatizaciju. Aplikacije, baze i AI modele povezuje u vizualne radne tokove (workflowe), a može se instalirati na vlastiti server, pa podaci ne izlaze iz vaše infrastrukture.',
        'Workflow složen za popodne radi dok se ništa ne promijeni. Kad API vrati grešku ili podatak stigne u neočekivanom obliku, tiho stane. Zato gradimo workflowe s obradom grešaka, zapisom svakog izvršavanja i obavijesti kad nešto zapne.',
        'n8n koristimo i sami, self-hosted na vlastitom serveru: workflowi pišu i objavljuju članke na blogu ove stranice i šalju besplatne vodiče onima koji ih zatraže. Na isti način vodimo i blog TheDogHabit o dresuri i navikama pasa: automatizirani sustav na našem serveru dvaput tjedno sam napiše i objavi članak, a uz svaki članak napravi i objavi kratki video na YouTubeu.',
      ],
      gets: [
        'n8n na vašem serveru ili u vašem n8n Cloud računu, u vašem vlasništvu',
        'HTTPS i zaštićen pristup sučelju',
        'Redovitu sigurnosnu kopiju workflowa i podataka',
        'Workflowe s obradom grešaka i obavijesti kad nešto zapne',
        'Opis svakog workflowa: što radi, odakle čita i kamo piše',
      ],
      notFor: 'Ako posao već rješava gotov dodatak u alatu koji koristite, n8n vam ne treba. Reći ćemo vam to prije ponude.',
      sections: [
        {
          h2: 'Održavanje',
          paragraphs: [
            'n8n izlazi u novoj verziji često, a aplikacije s kojima se povezuje mijenjaju svoje API-je. Bez održavanja workflow prije ili kasnije stane.',
            'Nadogradnje, nadzor i popravke nudimo kroz tehničko održavanje i podršku, kao i za ostale sustave koje gradimo.',
          ],
        },
      ],
      pricing: {
        q: 'Koliko košta n8n automatizacija?',
        bands: [
          {
            price: 'od 600 €',
            name: 'Postavljanje n8n-a',
            body: 'Self-hosted n8n na vašem serveru, s HTTPS-om, zaštićenim pristupom i sigurnosnom kopijom. Spreman za prve workflowe.',
            examples: [
              'Tim koji želi n8n, ali ne i brigu o serveru',
              'Prelazak s n8n Clouda na vlastiti server',
              'Podaci koji ne smiju izlaziti iz vaše infrastrukture',
            ],
            boundary: 'Server ili VPS plaća se zasebno, obično 5 – 20 € mjesečno.',
          },
          {
            price: '1.500 – 3.500 €',
            name: 'Workflow po mjeri',
            body: 'Jedan zadatak automatiziran od početka do kraja, s obradom grešaka i opisom kako radi.',
            examples: [
              'Upiti iz forme u CRM, uz automatski odgovor',
              'Opisi proizvoda ili objave koje piše AI, uz vaše odobrenje',
              'Narudžbe iz webshopa u knjigovodstvo ili dostavnu službu',
            ],
            boundary: 'Kad automatizacija obuhvaća više procesa ili vlastito sučelje, riječ je o AI automatizaciji poslovnih procesa.',
          },
        ],
        min: 600,
      },
      faq: [
        {
          q: 'Što je n8n?',
          a: 'Alat za automatizaciju otvorenog koda koji povezuje aplikacije, baze i AI modele u vizualne workflowe. Može raditi u n8n Cloudu ili na vašem vlastitom serveru.',
        },
        {
          q: 'Self-hosted ili n8n Cloud?',
          a: 'Self-hosted znači da podaci ostaju kod vas i da za interne potrebe tvrtke ne plaćate licencu, ali netko mora održavati server. n8n Cloud nema servera za održavanje, ali se plaća mjesečno. Preporučit ćemo jedno od toga prema broju workflowa i osjetljivosti podataka.',
        },
        {
          q: 'n8n, Zapier ili Make?',
          a: 'Za nekoliko jednostavnih veza Zapier ili Make često su dovoljni i brže se postave. n8n se isplati kad je izvršavanja puno, kad podaci ne smiju izlaziti iz vaše infrastrukture ili kad workflow treba logiku koju gotovi alati ne podnose.',
        },
      ],
    },
    {
      slug: 'ecommerce',
      path: 'ai-opisi-proizvoda-za-webshop',
      title: 'AI opisi proizvoda za webshop',
      description:
        'Generiranje opisa proizvoda kroz cijeli katalog, u vašem tonu i na jeziku tržišta na kojem prodajete. Kontrola prije objave, bez duplikata dobavljača.',
      h1: 'AI opisi proizvoda za cijeli katalog',
      lede:
        'Tisuće artikala bez opisa — ili s opisima prepisanim od dobavljača, koje Google tretira kao duplikat. Postavljamo proces koji ih piše kroz cijeli katalog.',
      intro: [
        'Katalog raste brže nego što ga netko stigne opisati. Opisi prepisani od dobavljača Google tretira kao duplikat, a strojni prijevod se vidi na prvu — i jedno i drugo košta vas pozicije u pretrazi.',
        'Postavljamo proces koji piše opise kroz cijeli katalog, u vašem tonu i s vašim nazivljem, na jeziku tržišta na kojem doista prodajete — ne naknadno preveden.',
        'Ništa ne ide van bez vašeg odobrenja. Kontrola prije objave dio je procesa, ne dodatak.',
      ],
      // Three sections the page was missing, aimed at the query rather than at
      // the brand: what this costs against the way the market prices the same
      // work, what duplicate supplier copy actually does, and why a translated
      // description is not the same as one written for that market. All three
      // belong here rather than in a blog post that would compete with this
      // page for the one query it targets.
      sections: [
        {
          h2: 'Po komadu, ali višestruko jeftinije',
          paragraphs: [
            'Objavljene hrvatske cijene za pisanje opisa kreću se od 5 do 25 € po opisu, ovisno o duljini i razini SEO obrade. Katalog od tisuću artikala je po toj logici između 5.000 i 25.000 €, a od tri tisuće između 15.000 i 75.000 €.',
            'Mi naplaćujemo postavljanje procesa, a zatim svaki opis. Postavljanje (490 €, uključuje 20 probnih opisa koje odobravate prije svega ostalog) plaća posao koji traje jednako za sto i za pet tisuća artikala: ton, nazivlje, pravila i kontrolu. Nakon toga opis košta 2 € do petstotog, 1,20 € do dvijetisućitog i 0,80 € iznad toga.',
          ],
          table: {
            head: ['Artikala', 'Po tržišnoj cijeni (5 – 25 € / opis)', 'Kod nas'],
            rows: [
              ['500', '2.500 – 12.500 €', '1.490 €'],
              ['1.000', '5.000 – 25.000 €', '2.090 €'],
              ['5.000', '25.000 – 125.000 €', '5.690 €'],
            ],
          },
          note: 'Cijene u tablici uključuju postavljanje. Svaki dodatni jezik: postavljanje 245 €, opisi po istim cijenama. Za razmjer: kroz vlastiti proizvod Lumenta AI prošlo je 12.000 opisa u devet dana — nije klijentski projekt, nego mjera da vaš katalog gotovo sigurno nije prevelik za ovo.',
        },
        {
          h2: 'Što opisi dobavljača stvarno rade',
          paragraphs: [
            'Uvriježeno je da Google kažnjava duplicirani sadržaj. Ne kažnjava, i to stoji u njihovoj vlastitoj dokumentaciji: „it\u2019s not something that will cause a manual action”. Ono što Google radi je gore od kazne jer je tiho — za isti sadržaj odabere jednu verziju koju će pokazati, a ostale ne pokazuje. Nema poruke, nema upozorenja u Search Consoleu; samo vas nema.',
            'Za vas to znači da na svojoj vlastitoj stranici proizvoda ne nastupate s ničim svojim. Jedino po čemu se možete razlikovati je cijena, a to je natjecanje koje dobiva onaj s najdubljim džepom.',
            'Vlastiti opis to mijenja iz temelja: stranica dobiva tekst koji nijedna druga trgovina nema, i počinje rangirati za način na koji vaši kupci pitaju, a ne onako kako je dobavljač napisao katalog.',
          ],
          // Sourced, because this section contradicts what most Croatian pages
          // on the subject say. A claim that goes against the consensus has to
          // stand on a document, not on us.
          sources: [
            { text: 'Google Search Central — SEO Starter Guide', href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
            { text: 'Google Search Central — kanonski URL-ovi', href: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' },
          ],
        },
        {
          h2: 'Napisano na jeziku tržišta, ne prevedeno',
          paragraphs: [
            'Prijevod prenosi rečenicu, ali ne prenosi upit. Njemački kupac ne traži prijevod hrvatske fraze — traži ono što Nijemci doista upisuju, a to je često druga riječ, drugi red veličine pretraga i drugi kupovni motiv.',
            'Zato opise pišemo na jeziku tržišta, s nazivljem i pretragama tog tržišta, a ne tako da hrvatski tekst provučemo kroz prevoditelj. Isti artikl može imati različit naglasak u Hrvatskoj i u Njemačkoj, jer se različito i kupuje.',
            'Praktična posljedica: dvije jezične verzije nisu dvostruki posao, ali nisu ni jedan posao s prijevodom na kraju. Zato svaki jezik računamo kao zaseban opis, po istim cijenama.',
          ],
        },
      ],
      pricing: {
        q: 'Koliko košta generiranje opisa proizvoda?',
        bands: [
          {
            price: '490 €',
            name: 'Postavljanje procesa',
            body: 'Postavljamo proces na vaš ton i vaše nazivlje i pišemo 20 probnih opisa na vašim artiklima. Tek kad ih odobrite, prolazimo ostatak kataloga. Svaki opis dolazi s naslovom i meta opisom, a uz katalog dobivate jedan krug ispravaka i tablicu za uvoz u webshop. Svaki dodatni jezik: 245 €.',
            examples: [
              'Katalog bez opisa, ili s opisima prepisanim od dobavljača',
              'Nova grupa artikala koju treba opisati u istom tonu kao postojeće',
            ],
            boundary: 'Ako imate stotinjak artikala i copywritera koji ih stigne obraditi, ovo vam ne treba.',
            // Qualifying someone out is only half the job; this says where to go instead.
            selfServe: {
              text: 'Manji katalog i želite to sami? Lumenta AI je naš alat koji piše opise — samoposluga, bez nas u procesu.',
              cta: 'Otvori Lumenta AI',
              href: 'https://lumenta.shop',
            },
          },
          {
            price: '2 € / opis',
            name: 'Do 500. opisa',
            body: 'Katalog od 500 artikala ukupno, s postavljanjem: 1.490 €.',
            examples: [
              'Katalog srednje veličine koji treba vlastite opise',
              'Nova sezona ili nova kategorija artikala',
            ],
            boundary: '',
          },
          {
            price: '1,20 € / opis',
            name: 'Od 501. do 2.000. opisa',
            body: 'Kad je proces postavljen, svaki sljedeći opis košta manje. 1.000 artikala ukupno: 2.090 €; 2.000 artikala: 3.290 €.',
            examples: [
              'Veliki katalog s više kategorija',
              'Isti katalog na dva tržišta',
            ],
            boundary: '',
          },
          {
            price: '0,80 € / opis',
            name: 'Svaki opis iznad 2.000.',
            body: 'Za velike kataloge i više tržišta. 5.000 artikala ukupno: 5.690 €. Svaki jezik pišemo na jeziku tržišta, ne prevodimo naknadno.',
            examples: [
              'Tisuće artikala',
              'Isti katalog na više tržišta',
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
          q: 'Koliko dugo traje obrada cijelog kataloga?',
          a: 'Katalog se pokriva u tjednima umjesto mjesecima. Točan raspon ovisi o broju artikala i broju jezika — recite oboje i dat ćemo procjenu.',
        },
        {
          q: 'Hoće li opisi zvučati kao generički AI tekst?',
          a: 'Proces se postavlja na vaš ton i vaše nazivlje, pa katalog zvuči kao jedan brend, a ne kao tisuću nasumičnih odlomaka.',
        },
        {
          q: 'Imamo stotinjak artikala — treba li nam ovo?',
          a: 'Ako imate copywritera koji ih stigne obraditi, ne treba. Ovo rješava problem razmjera.',
        },
      ],
    },
    {
      slug: 'architecture',
      path: 'odrzavanje-i-hosting-web-aplikacija',
      title: 'Održavanje i hosting web aplikacija',
      description:
        'Arhitektura, sučelje i pogon kod jednog tima. Backupi, nadzor i nadogradnje su uključeni, s dogovorenim vremenom odziva kad nešto padne.',
      h1: 'Održavanje i hosting web aplikacija',
      lede:
        'Kad su dizajn, kod i hosting kod tri različite strane, kvar postane rasprava o tome tko je kriv. Ovdje je jedan kontakt za sve.',
      intro: [
        'Kad su dizajn, kod i hosting kod tri različite strane, kvar postane rasprava o tome tko je kriv. Vi u međuvremenu ne radite.',
        'Arhitektura, sučelje i pogon ostaju kod jednog tima. Backupi, nadogradnje i nadzor su uključeni, ne dodatna stavka na računu.',
        'Isti nadzor i iste noćne backupe vrtimo na vlastitim proizvodima. Ono što nudimo vama već drži naše u zraku.',
      ],
      pricing: {
        q: 'Koliko košta održavanje aplikacije mjesečno?',
        bands: [
          {
            price: '350 – 900 € / mj',
            name: 'Jedna aplikacija',
            body: 'Nadzor koji radi i kad nitko ne gleda, noćni backupi s provjerom ispravnosti, nadogradnje prije nego što postanu problem, i jedan kontakt kad nešto stane.',
            examples: [
              'Aplikacija koju smo gradili mi',
              'Postojeći sustav koji preuzimamo nakon pregleda',
            ],
            boundary: 'Ovo nije održavanje web stranice. Ako trebate ažuriranje pluginova na WordPressu, jeftinije ćete proći drugdje.',
          },
          {
            price: '900 – 2.500 € / mj',
            name: 'Više sustava',
            body: 'Nekoliko aplikacija ili okruženja pod istim nadzorom, s dogovorenim vremenom odziva i planom što se radi kad nešto padne.',
            examples: [
              'Produkcija i testno okruženje uz nekoliko servisa',
              'Više aplikacija koje dijele bazu ili prijavu',
            ],
            boundary: 'Ako imate vlastiti tehnički tim, radimo samo dio koji vam nedostaje.',
          },
        ],
        min: 350,
        max: 2500,
        unit: 'MON',
      },
      faq: [
        {
          q: 'Što je uključeno u održavanje?',
          a: 'Backupi i nadzor koji rade i kad nitko ne gleda, nadogradnje prije nego što postanu problem, i jedan kontakt s dogovorenim vremenom odziva.',
        },
        {
          q: 'Imamo vlastiti tehnički tim — možete li pokriti samo dio?',
          a: 'Možemo. Radimo dio koji vam nedostaje — recite koji.',
        },
        {
          q: 'Preuzimate li aplikaciju koju nije radio vaš tim?',
          a: 'Preuzimamo, nakon pregleda postojećeg sustava. Ako je stanje takvo da održavanje nema smisla bez zahvata, reći ćemo vam to prije nego što se dogovorimo.',
        },
      ],
    },
  ],

  serviceDetailPage: {
    eyebrow: 'Usluga',
    readingH2: 'Vodiči i tekstovi o ovome',
    pricingH2: 'Okvirna cijena',
    // Stated once, here, rather than per service. While the obrt is outside the
    // VAT system the invoice says so anyway; writing it from the start means
    // entering the system later is not read as a 25% price rise. The second
    // clause tells a buyer outside the VAT system the real figure today; on
    // entering the system, delete it and nothing else changes.
    vatNote: 'Sve cijene su bez PDV-a; trenutno nismo u sustavu PDV-a, pa ga na računu nema. Konačna ponuda ovisi o opsegu — raspon je tu da odmah znate jesmo li u istom redu veličine.',
    priceQ: 'Koliko košta?',
    getsH2: 'Što dobivate',
    notForH2: 'Kad ovo nije za vas',
    faqH2: 'Česta pitanja',
    sourcesLabel: 'Izvor',
    closingH2: 'Zvuči kao vaš problem?',
    closingLede: 'Opišite ga običnim riječima. Ako nismo pravi ljudi za to, reći ćemo vam — taj odgovor je besplatan.',
    closingCta: 'Javite nam se',
    allServices: 'Sve usluge',
    otherH2: 'Ostale usluge',
  },

  workPage: {
    eyebrow: 'Radovi',
    h1: 'Radimo na onome što prodajemo.',
    lede:
      'Nisu ovo logotipi klijenata na zidu. Ovo je pet proizvoda koje smo izgradili, pustili u rad i još ih održavamo — i svaki je živ upravo sada. Otvorite ih i prosudite sami. Šesti je Narrator, interni alat na kojem radimo lokalizaciju videa.',
    problem: 'Problem',
    built: 'Što smo izgradili',
    result: 'Rezultat',
    lesson: 'Zašto je to vama važno',
    visit: 'Otvori',
    closingH2: 'Treba vam nešto slično?',
    closingLede: 'Opišite problem i reći ćemo vam što je potrebno.',
    closingCta: 'Javite nam se',
    allWork: 'Svi radovi',
    shotAlt: 'Snimka zaslona naslovnice: {name}',
  },

  contactPage: {
    eyebrow: 'Kontakt',
    h1: 'Recite nam što bi trebalo postojati.',
    lede:
      'Opišite problem, ne rješenje. Ako nismo pravi ljudi za to, reći ćemo vam — taj odgovor je besplatan i objema stranama štedi mjesec dana.',
    openMail: 'Otvori u mail programu',
    copy: 'Kopiraj adresu',
    copied: 'Kopirano',
    expectH2: 'Što možete očekivati',
    helpH2: 'Što nam pomaže da brzo odgovorimo',
    help: [
      'Što bi ta stvar trebala raditi, običnim riječima',
      'Postoji li već nešto i što s time ne valja',
      'Otprilike kada mora biti živo i što se događa ako ne bude',
      'Okvir budžeta — i grub raspon uštedi puno nagađanja',
    ],
    form: {
      h2: 'Pošaljite upit',
      name: 'Ime i prezime',
      email: 'E-mail',
      message: 'Opišite problem',
      messageHint: 'Običnim riječima. Ako već nešto postoji, napišite što s time ne valja.',
      submit: 'Pošalji upit',
      sending: 'Šaljem…',
      okTitle: 'Primljeno.',
      okBody: 'Javljamo se u roku od 24 sata.',
      failed: 'Slanje nije uspjelo.',
      // Keyed by the code the route returns, so the visitor reads the reason in
      // the language of the page they are on.
      errors: {
        rate_limited: 'Prebrzo. Pričekajte pola minute pa pokušajte ponovno.',
        invalid_name: 'Unesite ime.',
        invalid_email: 'Unesite ispravnu e-mail adresu.',
        message_too_long: 'Poruka je predugačka.',
        not_configured: 'Forma trenutno ne radi na našoj strani.',
        save_failed: 'Spremanje nije uspjelo.',
        send_failed: 'Slanje nije uspjelo. Pokušajte ponovno ili nam pišite izravno e-mailom.',
      },
      mailFallback: 'Pošaljite iz svog mail programa',
      mailPrefill: 'Radije iz svog mail programa? Otvori s ispunjenim podacima',
      honeypot: 'Ne popunjavati',
      subject: 'Upit preko web stranice',
    },
  },

  // Entry prices for the home page and /services. The figures themselves are
  // not here: they come from serviceDetails[].pricing.min and videoPage.priceMin
  // through servicePriceFor(), so there is one number to change, not three.
  prices: {
    packagesLabel: 'Paketi',
    from: 'od {price}',
    perMonth: '/ mj',
    label: 'Cijene',
    h2: 'Okvirne cijene',
    lede: 'Šest usluga, šest početnih iznosa. Na stranici svake usluge piše što ulazi u koji raspon i gdje počinje sljedeći.',
    more: 'Okvirna cijena',
    cta: 'Zatražite ponudu',
  },

  videoPage: {
    // Page title, now that video is a package rather than a card of its own.
    title: 'Naracija i lokalizacija videa',
    // Lowest figure in pricing[] below, as a number for servicePriceFor().
    priceMin: 450,
    eyebrow: 'Usluge',
    pricingH2: 'Okvirna cijena',
    // Priced by language, because that is how the work actually costs: the
    // first pass carries the script, the voice and the mix, and every further
    // language after it is close to free. One band covering "up to three
    // languages" charged the same for one as for three.
    pricing: [
      {
        price: '450 – 900 €',
        name: 'Jedan film, jedan jezik',
        body: 'Scenarij, glas, miks ispod zvuka koji snimka već nosi, i titlovi u formatu koji odredište prihvaća. Vaša se slika ne kodira ponovno.',
      },
      {
        price: '+150 – 300 €',
        name: 'Svaki dodatni jezik',
        body: 'Isti film na još jednom tržištu. Prvi prolaz nosi scenarij i miks, pa svaki jezik nakon njega košta znatno manje.',
      },
      {
        price: 'od 1.800 €',
        name: 'Više filmova',
        body: 'Serija snimaka ili cijeli katalog materijala, po opsegu.',
      },
    ],
    vatNote: 'Sve cijene su bez PDV-a; trenutno nismo u sustavu PDV-a, pa ga na računu nema. Cijena ovisi o duljini snimke; dodatni jezici naplaćuju se po komadu.',
    h1: 'Jedan film. Svako tržište na kojem prodajete.',
    lede:
      'Ponovno snimanje za svaki jezik način je na koji umiru budžeti za video. Mi narriramo ono što već imate i iz jednog prolaza radimo verziju za svako tržište.',
    cta: 'Razgovarajmo o filmu',

    gapH2: 'Dio koji nitko ne rješava',
    gapP: [
      'Većina snimaka nije nijema. Ima glazbu, voditelja ili intervju — a upravo se tu automatski alati za naraciju raspadaju. Pretpostavljaju prazan zvuk i govore preko onoga tko već govori.',
      'Mi prepoznajemo gdje snimka već nosi glas i naraciju smještamo oko njega. Preko vašeg voditelja nitko ne govori. Glazba ne guši rečenicu. To nije postavka koje se netko sjetio uključiti, nego mjerenje iz samog zvuka.',
    ],

    howH2: 'Kako teče',
    howLede: 'Četiri koraka, a rezultat vidite nakon svakog, ne tek na kraju.',
    steps: [
      ['Scenarij', 'Pišemo naraciju za snimke koje već imate, glasom kojim vaš brend doista govori. Duljinu računamo unatrag iz trajanja, pa se nigdje ne žuri i nigdje ne ostaje bez slike.'],
      ['Glas', 'Neuralni glasovi na više od sto jezičnih i regionalnih varijanti, uz kontrolu tempa, visine i izvedbe. Kandidate slušate na vlastitoj snimci prije nego se išta finalizira.'],
      ['Miks', 'Postojeća podloga se ne baca. Spušta se ispod glasa za izmjerenu vrijednost i vraća u pauzama, pa film zadrži energiju umjesto da postane prezentacija s glasom preko nje.'],
      ['Isporuka', 'Gotov master po jeziku i datoteka s titlovima nazvana onako kako svaka platforma traži. Vaša slika se ne kodira ponovno, osim ako tražite natpise upisane u sliku.'],
    ],

    quote: ['Film na našoj naslovnici nastao je upravo tako — ', 'scenarij, glas, miks i titlovi', ', alatima koje smo sami izgradili jer ništa gotovo nije radilo kako treba.'],

    capsH2: 'Titlovi nisu naknadna misao',
    capsP: [
      'Većina ljudi vaš video prvi put vidi bez zvuka. Bez titlova naracija koju ste platili za njih jednostavno ne postoji.',
      'Svaka isporuka uključuje titlove po jeziku, nazvane onako kako odredište traži — Facebook odbija upload ako je naziv datoteke pogrešan, a to je vrsta detalja koja kampanji tiho pojede doseg.',
    ],

    getH2: 'Što dobivate',
    get: [
      'Gotov master po jeziku, slika netaknuta',
      'Titlove po jeziku, u formatu koji svaka platforma prihvaća',
      'Scenarij naracije, pa su riječi vaše i možete ih ponovno koristiti',
      'Timecodeove, pa kasnija izmjena ne znači počinjanje ispočetka',
    ],

    closingH2: 'Imate snimke koje bi mogle raditi više?',
    closingLede:
      'Pošaljite nam što imate i koja su tržišta važna. Reći ćemo vam što bi bilo potrebno — a ako se ne isplati, reći ćemo i to.',
  },

  services: [
    {
      slug: 'websites',
      title: 'Web stranice i digitalne platforme',
      short: 'Stranice i webshopovi koji se učitavaju odmah, rade na jeziku vaših kupaca i spremni su za Google i AI pretraživače.',
      body: [
        'Većina stranica malih tvrtki izgubi posjetitelja prije prve rečenice: spora je, izgleda kao kod konkurencije, a obrazac za upit nitko ne ispunjava.',
        'Radimo stranice i webshopove koji se učitavaju odmah na svakom zaslonu, na jezicima vaših kupaca, i tehnički su pripremljeni za Google i za AI asistente koji sve češće odgovaraju umjesto njega.',
        'Što ulazi u cijenu, a što ne, zapisano je prije nego što počnemo — bez iznenađenja na računu.',
      ],
    },
    {
      slug: 'platforms',
      title: 'Razvoj prilagođenih aplikacija',
      short: 'Od ideje do produkcije — objavljeno, nadzirano i spremno za stvarne korisnike prvog dana.',
      body: [
        'Većina projekata ne propadne na ideji. Propadnu na dionici između dizajna koji izgleda dobro i sustava koji preživi prvih sto korisnika.',
        'Gradimo cijeli put: model podataka, aplikaciju, objavu, nadzor. Ne prototip koji dobro izgleda na prezentaciji, a onda se sruši pod stvarnim katalogom.',
        'Dobivate proizvod koji radi, repozitorij u kojem živi i objavu koju možete pratiti — a ne dokument o primopredaji koji sve to opisuje.',
      ],
    },
    {
      slug: 'ai',
      title: 'Automatizacija poslovnih procesa',
      short: 'Ručni posao koji se ponavlja svaki tjedan preuzima proces — u sustavima koje tim već koristi.',
      body: [
        'Netko svaki tjedan prepisuje podatke iz jednog sustava u drugi. Netko ručno slaže izvještaj koji svaki mjesec izgleda isto. To nije problem ljudi, nego procesa.',
        'Krećemo od jednog konkretnog zadatka i mjerimo koliko sati oslobađa. AI ulazi tamo gdje se isplati, a ne tamo gdje dobro zvuči.',
        'Proces živi u alatima koje tim ionako otvara svako jutro. Nitko ne mora učiti novo sučelje.',
      ],
    },
    {
      slug: 'integrations',
      title: 'Integracija različitih sustava',
      short: 'Webshop, knjigovodstvo, CRM i skladište koji sami razmjenjuju podatke, umjesto da ih netko prepisuje.',
      body: [
        'Narudžba stigne u webshop, netko je prepiše u knjigovodstvo, pa ručno ažurira zalihe. Svaki prepisani podatak mjesto je za grešku i sat koji nitko ne vidi.',
        'Povezujemo sustave koje već koristite tako da podatak upišete jednom, a ostali ga preuzmu sami — u jednom smjeru ili u oba.',
        'Kad jedna strana promijeni svoj API, integracija se mijenja s njom. Za to služi održavanje.',
      ],
    },
    {
      slug: 'ai-solutions',
      title: 'AI rješenja i integracije',
      short: 'AI tamo gdje je posao čitanje i pisanje: opisi za cijeli katalog, naracija videa na svakom jeziku, dokumenti koji se sami obrade.',
      body: [
        'Tisuće artikala bez opisa, video koji govori samo jednim jezikom, PDF-ovi koje netko ručno prepisuje. To su poslovi u kojima AI stvarno štedi vrijeme, jer je posao tekst i jezik.',
        'Svako od tih rješenja prvo radi na našim proizvodima: Lumenta AI piše opise, Narrator radi naraciju videa, DocuFlow čita račune.',
        'Odobrenje prije objave uvijek ostaje kod vas.',
      ],
      // Packages with their own pages and prices; this card is their umbrella.
      packages: [
        {
          slug: 'ecommerce',
          name: 'Opisi proizvoda za webshop',
        },
        {
          slug: 'video',
          name: 'Naracija i lokalizacija videa',
        },
      ],
    },
    {
      slug: 'architecture',
      title: 'Tehničko održavanje i podrška',
      short: 'Nadzor, backupi i nadogradnje — i jedan kontakt kad nešto stane.',
      body: [
        'Većina onoga što u projektu pođe po zlu pođe po zlu na primopredaji: između dizajnera i programera, ili između agencije i onoga kome je tiho proslijedila posao.',
        'Arhitekturu, sučelje i pogon držimo u istom timu, pa nema šava kroz koji stvari propadaju.',
        'To uključuje i neatraktivan dio — sigurnosne kopije, nadogradnje, nadzor i to da smo dostupni kad nešto pukne.',
      ],
    },
  ],

  work: [
    {
      slug: 'bezmaske',
      kind: 'Živa platforma',
      short: 'Platforma za recenzije poslodavaca u Hrvatskoj i regiji — i lekcija o tome kako modernu web aplikaciju natjerati da se pojavi na Googleu.',
      problem:
        'Platforma za recenzije živi ili umire na tražilicama i na tome kako joj linkovi izgledaju kad ih netko podijeli. Oboje je upravo ono što moderne web aplikacije rade loše iz kutije: tražilice i društvene mreže vide praznu stranicu umjesto sadržaja.',
      built: [
        'Stranice se sada u Google pretrazi pojavljuju kao pravi sadržaj, ne kao prazna ljuska',
        'Kad netko podijeli link na Facebooku ili LinkedInu, prikaže se prava stranica sa slikom i naslovom — ne generička kartica cijelog sajta',
        'Nova recenzija se u Google indeksu pojavi sama, bez ručnog prijavljivanja svake stranice',
        'Baza se svaku noć sigurnosno kopira, provjerava i sprema izvan servera — pad servera ne znači i gubitak podataka',
      ],
      lesson:
        'Sajt s recenzijama zna napraviti puno timova. Napraviti onaj koji tražilice i društvene mreže tretiraju kao pravi sajt — bez pisanja ispočetka — dio je za koji treba iskustvo.',
    },
    {
      slug: 'lumenta-ai',
      kind: 'Živi proizvod',
      title: '12.000 opisa u devet dana — provjereni kapacitet sustava',
      short: 'AI copywriting za e-trgovinu — cijeli katalog u jednom brand tonu, na hrvatskom i njemačkom.',
      problem:
        'Katalog raste brže nego što ga itko stigne opisati. Opisi preuzeti od dobavljača Google tretira kao duplikat, a vanjski copywriter za tekst naplaćuje 3 do 15 eura po artiklu — na katalogu od 12.000 artikala to je trošak koji nijedna trgovina ne planira.',
      built: [
        'Sustav koji piše opis za svaki artikl u tonu brenda i s njegovim nazivljem, na jeziku tržišta, a ne naknadno preveden.',
        'Svaki tekst prolazi provjeru kvalitete prije objave, a trošak generiranja je ograničen po artiklu, pa se ne može oteti.',
        'Uz katalog, alati za svakodnevne objave — Instagram, Facebook, TikTok, YouTube, newsletter — na jednom mjestu. Nastali su iz naše vlastite potrebe: objave na više mreža trošile su nam sate, a postojeći alati bili su razbacani, svaki sa svojom pretplatom.',
        'Lumenta Motion: ubacite gotovu TikTok skriptu ili ispunite nekoliko polja umjesto nje i dobijete renderiran MP4 spreman za objavu.',
      ],
      result: [
        'Kapacitet, izmjeren simulacijom s paralelnim tokovima: 12.000 opisa u 9 dana — prosjek obrade 65 sekundi po tekstu',
        '0,02 € trošak generiranja po opisu, naspram 3–15 € po tekstu kod vanjskog copywritera',
        'Osam alata u produkciji, od opisa proizvoda do newslettera',
      ],
      lesson:
        'Kontrola troška, predmemorija i provjera kvalitete razrađene su ovdje, na vlastitom proizvodu. U vaš projekt ulaze gotove. Ne učimo na vašem katalogu.',
      closingH2: 'Imate sličan problem?',
      closingLede: 'Opišite ga i reći ćemo vam što je potrebno.',
    },
    {
      slug: 'the-dog-habit',
      kind: 'Živa publikacija',
      short: 'Publikacija koja se sama istražuje, piše i ilustrira — i po istom rasporedu objavljuje na vlastiti YouTube kanal.',
      problem:
        'Sadržajni sajtovi umiru od neredovitosti. Objavljivati tjedno ručno je posao; objavljivati tjedno godinu dana sasvim je drugi posao — a čim stanete, promet ode s vama.',
      built: [
        'Proces od kraja do kraja: istraživanje, pisanje, generiranje slika, objava',
        'Kratke video forme koje se generiraju i objavljuju na vlastiti YouTube kanal po rasporedu',
        'Radi bez nadzora — nitko ne otvara uređivač da bi to održao',
        'Svaki korak je provjerljiv, pa je slab rezultat sljediv, a ne misteriozan',
      ],
      lesson:
        'Ovo je dokaz da automatizacija sadržaja preživi dodir sa stvarnošću: stvarna publika, stvaran raspored, i to na blogu i video kanalu istovremeno.',
    },
    {
      slug: 'unmaskedwords',
      kind: 'Živa platforma',
      short: 'Anonimna platforma za ono što ljudi ne potpisuju svojim imenom.',
      problem:
        'Anonimnost je lako obećati, a teško doista isporučiti. Inženjerstvo je uglavnom u odluci što odbijate pohraniti.',
      built: [
        'Osmišljeno tako da nema puno toga što bi moglo procuriti',
        'Dijeli infrastrukturu s ostalim projektima, ali ne i njihove podatke',
        'Radi na istom serveru koji sami držimo i sami arhiviramo',
      ],
      lesson:
        'Naučilo nas je kako voditi više neovisnih proizvoda s jednog pomno održavanog servera — odluka koja klijentski budžet drži razumnim.',
    },
    {
      slug: 'docuflow-ai',
      kind: 'Živi proizvod',
      title: 'DocuFlow — AI obrada računa i eRačuni za male tvrtke',
      short:
        'AI obrada računa za male tvrtke u doba Fiskalizacije 2.0: eRačuni stižu sami, a PDF-ove, skenove i fotografije čita AI i pretvara u akciju jednim odobrenjem.',
      problem:
        'Fiskalizaciju 2.0 počeli smo pratiti dok još nitko nije točno znao kako će raditi ni zašto se uvodi. Kad smo zakopali dublje, uočili smo ono što se u najavama nije spominjalo: obavezan eRačun ne znači kraj papira. Mala tvrtka i dalje dobiva PDF-ove, fotografirane račune, skenove i gotovinske potvrde — samo sada uz eRačune. Dva svijeta, a nijedan alat za oba.',
      built: [
        'eRačuni stižu automatski preko certificiranog informacijskog posrednika (ePoslovanje ili doku.hr). Podaci su već strukturirani, pa se na njih ne troši AI obrada.',
        'Sve ostalo — PDF, sken, fotografiju — čita AI (Claude) i izvlači iznose, rokove, IBAN i OIB u strukturirane, provjerljive podatke.',
        'Action Engine koji predlaže sljedeći korak — podsjetnik za plaćanje, knjigovodstveni zadatak — i šalje ga tek kad ga osoba odobri, uz pravi email iza svakog odobrenog podsjetnika',
        'Praćenje AI troška po pozivu ugrađeno od prvog dana, pa proizvod zna svoju maržu prije nego je sazna prvi kupac',
        'Sigurnosni prolaz koji većina timova preskoči: audit svake funkcije u bazi koja se izvršava s povišenim ovlastima, zatvaranje dozvola za koje nitko nije pamtio da su otvorene',
      ],
      result: [
        'Pravi eRačun poslan je kroz testno okruženje posrednika, preuzet i prikazan u aplikaciji — bez ijednog AI poziva. „eRačuni bez troška AI obrade“ izmjereno je, a ne pretpostavljeno.',
        'AI ekstrakcija mjerena je na stvarnim fotografiranim i skeniranim hrvatskim računima i uplatnicama. Sporne znamenke IBAN-a i OIB-a rješavaju se kontrolnim sumama (mod-97, mod 11-10), a ne nagađanjem.',
        'U produkciji, cijeli proizvod na hrvatskom',
      ],
      lesson:
        'AI poziv koji pročita dokument lakša je polovica. Povjerenje se zarađuje svime oko njega — korakom provjere koji se ne preskače, troškom koji se može objasniti, pristupom za koji se može dokazati da je zaključan. I jasnom granicom: DocuFlow svjesno ne fiskalizira primitak, jer je to zakonska uloga posrednika. Korisnika kroz taj korak upućuje, umjesto da glumi da ga preuzima.',
    },
    {
      slug: 'narrator',
      kind: 'Interni alat',
      title: 'Narrator — jedan video, više od sto jezika',
      short: 'Vlastiti alat za višejezičnu naraciju videa — tajming, glazba, titlovi i prijevod u jednom prolazu.',
      problem:
        'Za promo videe Lumenta Labsa trebale su nam naracije na više jezika. Mogli smo plaćati studio za svaki jezik ili pretplatu na TTS servis. Umjesto toga napravili smo vlastiti alat — za pet dana.',
      built: [
        'Naracija na Azure Neural TTS-u, raspoređena oko dijelova u kojima originalni video već govori — alat ih pronalazi sam',
        'Glazba se automatski stišava ispod glasa',
        'Titlovi se izvoze u formatu koji prihvaćaju YouTube i Facebook',
        'Prevedene verzije jednim klikom, a nazivi brendova ostaju netaknuti',
        'Više od sto jezika na raspolaganju — novi jezik ne traži novi alat ni novog spikera',
      ],
      result: [
        'Isti promo video dobio je naraciju na četiri jezika: engleskom, njemačkom, hrvatskom i nizozemskom',
        'Napravljen za pet dana i od tada u svakodnevnoj upotrebi',
        'Na njemu radimo naracije za vlastite promo videe i za filmove i videe koje radimo za klijente',
      ],
      lesson:
        'Najskuplji dio lokalizacije nije glas, nego sve oko njega: tajming, glazba, titlovi, nazivi brendova. Kad se to automatizira, novi jezik prestaje biti projekt i postaje klik. Na tome radi naša usluga lokalizacije videa — vi dobivate verziju za svako tržište, a ne novi projekt za svaki jezik.',
      closingLink: { path: '/services/video', label: 'Usluga lokalizacije videa' },
    },
  ],

  pillars: [
    ['Izravno', 'Bez posrednika i bez voditelja projekta koji vaša pitanja prenosi nekome trećem.'],
    ['Konkretno', 'Jasan dogovor i definirana isporuka, a ne prezentacija o njoj.'],
    ['Mjerljivo', 'Znate što se gradi, koliko košta i kada je gotovo.'],
  ],
};

export default hr;
