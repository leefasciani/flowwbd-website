/* ============================================================
   Page Content
   Edit this file to update all on-page copy, labels, links
   and card content without touching index.html
   ============================================================ */

const content = {

  // ── Navigation ────────────────────────────────────────────
  nav: {
    links: [
      { label: 'Who we serve', href: '#who-we-serve' },
      { label: 'Platform',     href: '#platform'     },
      { label: 'Solutions',    href: '#solutions'    },
      { label: 'Membership',   href: '#membership'   },
      { label: 'Company',      href: '#company'      },
    ],
    cta: { label: 'Apply Now', href: '#apply' },
  },

  // ── Hero ─────────────────────────────────────────────────
  hero: {
    label:       'Broker-Dealer Sponsorship',
    titleLight:  'The BD Built for ',
    titleItalic: 'Both Sides',
    titleLight2: 'of the Atlantic',
    description: 'PONT Capital gives independent capital markets professionals the compliance infrastructure to operate in US and UK markets, under a single sponsorship arrangement. Keep your independence. Keep your clients. Lose the compliance headache.',
    ctas: [
      { label: 'Apply for membership →', href: '#apply',   style: 'primary'   },
      { label: 'Quick call',             href: '#contact', style: 'secondary' },
    ],
    stats: [
      { emoji: '🇺🇸',                          value: 'FINRA',   label: 'All 53 US states & territories'        },
      { emoji: '🇬🇧',                          value: 'FCA',     label: 'Authorised in the UK'                  },
      { icon:  'picto-global-transactions',   value: '15a-6',   label: 'Chaperoning for foreign broker-dealers' },
      { icon:  'picto-48-hours',              value: '14 days', label: 'Typical US onboarding timeline'         },
    ],
  },

  // ── Section 01 — Who We Serve ─────────────────────────────
  // ── Title styling ────────────────────────────────────────
  // Use inline tags within any title string to style individual words:
  //   <em>word</em>              → italic gold  (display font)
  //   <span class="gold">word</span>  → upright gold
  //   <span class="white">word</span> → force white (overrides gold)
  //   Combine: <em><span class="white">word</span></em> → italic white
  whoWeServe: {
    titleItalic: 'One Platform. ',
    titleBase:   'Three Kinds of Professionals.',
    description: "We're founder friendly, with transparent fees, no matter the scale of your business.",
    cards: [
      {
        image:       '/images/img_individuals.png',
        imageAlt:    'Independent capital markets professional',
        eyebrow:     'Individuals',
        title:       '<em class="white">Independent</em> Capital Markets Professionals',
        description: 'You need FINRA sponsorship to legally raise capital and receive fees — without giving up your brand, your clients, or your economics.',
        ctaLabel:    'See how it works',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_boutique.png',
        imageAlt:    'Boutique investment bank',
        eyebrow:     'For Firms',
        title:       'Boutique <em span class="white">Investment Banks</em> & Advisory Firms',
        description: 'Your firm is spending too much time and money running your own BD. PONT Capital gives you institutional compliance infrastructure at a fraction of the cost.',
        ctaLabel:    'Explore',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_internationalFirms.png',
        imageAlt:    'International firms',
        eyebrow:     'For Cross-Border',
        title:       '<em span class ="white">International </em> Firms Accessing US & UK Markets',
        description: 'UK or EU-based and seeking US access? US-based and working with UK counterparties? One membership covers both markets. No duplicate regulatory relationships.',
        ctaLabel:    'Explore Cross-border coverage',
        ctaHref:     '#',
      },
    ],
  },

  // ── Section 02 — Why PONT ────────────────────────────────
  whyPont: {
    eyebrow:     'Why PONT Capital?',
    titleItalic: 'What No Other',
    titleBase:   'BD Sponsor Offers',
    description: 'Every other sponsorship platform covers one market. We cover two, and we have no commercial interest in your deal flow.',
    cards: [
      {
        image:       '/images/img_independence.png',
        imageAlt:    'Your independence protected',
        eyebrow:     '01',
        title:       'Your <em span class ="white">Independence</em>, Protected',
        description: 'Your clients stay yours. Your economics stay yours. Your brand stays yours. FlowwBD provides the regulatory backbone — nothing more, nothing less.',
        ctaLabel:    'Learn more →',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_builtFor.png',
        imageAlt:    'Institutional infrastructure',
        eyebrow:     '02',
        title:       '<em span class ="white">Institutional</em> Infrastructure',
        description: 'Branded deal rooms. Mobile investor app. Engagement analytics. Automated compliance. Built on FlowwOS, an institutional-grade infrastructure without the institutional overhead.',
        ctaLabel:    'Learn more →',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_Onboard.png',
        imageAlt:    'Weeks not months',
        eyebrow:     '03',
        title:       '<em span class ="white">Weeks</em>, Not Months',
        description: "Most BD sponsorship processes take months of back-and-forth. PONT's structured onboarding gets you compliant and operational in two weeks.",
        ctaLabel:    'Learn more →',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_internationalFirms.png',
        imageAlt:    'Dual-market coverage',
        eyebrow:     '04',
        title:       '<em span class ="white">Dual-Market</em> Coverage',
        description: 'Whether you\'re raising capital in New York or London, your compliance moves with you. No legacy BD covers both markets. Pont Capital does.',
        ctaLabel:    'Learn more →',
        ctaHref:     '#',
      },
    ],
  },

  // ── Testimonial ───────────────────────────────────────────
  testimonial: {
    quote: '"I\'d been trying to run US and UK deals through two separate BD relationships for two years. With EverMark I did my first cross-border placement in six weeks. The compliance was handled, the deal page looked better than anything I\'d built before and my LPs actually used the app."',
    name:  'James Whitfield',
    role:  'Managing Director, Ashmore Capital Partners',
  },

  // ── 3 Steps ───────────────────────────────────────────────
  steps: {
    titleItalic: '3 Steps to',
    titleBase:   'Fully Compliant',
    description: 'From application to active in days, not months.',
    items: [
      {
        number:      '01',
        title:       'Apply',
        description: 'Tell us about your practice, your licenses, and where you operate. We review every application within 48 hours and schedule an intro call.',
      },
      {
        number:      '02',
        title:       'Onboard',
        description: 'Complete digital setup through FlowwOS. We handle FINRA registration, state notifications, and compliance configuration — you focus on clients.',
      },
      {
        number:      '03',
        title:       'Operate',
        description: 'Work your deals. Serve your clients. Operational in 2–4 weeks, not the 6–18 months it takes to build your own BD. Our supervision team is there when you need them.',
      },
    ],
  },

  // ── Platform ─────────────────────────────────────────────
  platform: {
    titleItalic: 'Modern Compliance Infrastructure. ',
    titleBase:   'Not Another Spreadsheet.',
    description: 'Pont Capital runs on FlowwOS, everything in one place, from onboarding to supervision.',
    cards: [
      {
        image:       '/images/img_dealRooms.png',
        imageAlt:    'Deal rooms',
        eyebrow:     'Deal Rooms',
        title:       'Investor-Grade Presentations',
        description: 'Present your deals in a professional, branded environment, your identity, your clients. No more PDF attachments and Dropbox links. Investor-grade presentation from day one.',
        ctaLabel:    'FlowwOS →',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_mobile.png',
        imageAlt:    'Investor mobile app',
        eyebrow:     'Investor App',
        title:       'Mobile-First Investor Experience',
        description: 'Your investors access deals, documents, and updates through a dedicated mobile app, an experience your investors expect from an institutional counterparty.',
        ctaLabel:    'FlowwOS →',
        ctaHref:     '#',
      },
      {
        image:       '/images/img_track.png',
        imageAlt:    'Engagement analytics',
        eyebrow:     'Engagement Analytics',
        title:       'Data-Driven Follow-Up',
        description: "See who's reading your materials, how long they spent, what questions they're asking. Run smarter follow-up conversations based on data, not guesswork.",
        ctaLabel:    'FlowwOS →',
        ctaHref:     '#',
      },
    ],
  },

  // ── Infrastructure ────────────────────────────────────────
  infrastructure: {
    titleItalic: 'Infrastructure Built',
    titleBase:   'for the Long Term.',
    description: 'Pont Capital is backed by FlowwMarkets. A regulated entity with FCA authorisation and FINRA registration. Part of a broader group built for global capital markets.',
    cards: [
      // {
      //   icon:        'picto-protection',
      //   title:       'Regulatory Foundation',
      //   description: 'The FCA-authorised and FINRA-registered entity underlying the entire Floww group. The regulatory spine that makes FlowwBD possible.',
      // },
      // {
      //   icon:        'picto-compliant-by-design',
      //   title:       'BD Sponsorship',
      //   description: 'FINRA and FCA broker-dealer sponsorship for independent capital markets professionals. The only platform covering both markets under one membership.',
      //   ctaLabel:    'Apply for Membership',
      //   ctaHref:     '#apply',
      //   ctaStyle:    'secondary',
      // },
      // {
      //   icon:        'picto-platform',
      //   title:       'Reg–Tech Platform',
      //   description: 'Regulatory technology and compliance infrastructure for financial services firms — FlowwOS, fund licensing, and SPV structuring.',
      //   ctaLabel:    'Learn about Floww.io →',
      //   ctaHref:     '#',
      //   ctaStyle:    'secondary',
      // },
    ],
  },

  // ── Membership / Pricing ──────────────────────────────────
  membership: {
    eyebrow:     'Membership',
    titleItalic: 'BD Sponsorship That Pays for Itself ',
    titleBase:   'on the First Deal.',
    description: '$185/rep/month plus a share of placement fees, only when you earn them. No BD overhead, no compliance headcount, no net capital requirements.',
    compareCards: [
      {
        icon:        'picto-grow-syndicate-2',
        category:    'Your Own Broker Dealer',
        value:       '$230–465k',
        description: 'Per year in overhead\n6–18 months to operational',
        labelText:   'Legacy',
        labelStyle:  'gold',
        cardStyle:   'subtle',
      },
      {
        icon:        'icon-investment-bank',
        category:    'US-only BD Sponsorship',
        value:       'Member Fee',
        description: 'US markets only\n2–4 weeks to operational',
        labelText:   'US Only',
        labelStyle:  'gold',
        cardStyle:   'subtle',
      },
      {
        icon:        'picto-global-transactions',
        category:    'FINRA + FCA',
        value:       '$185',
        description: 'Per rep, per month\nFee share on deals\nUS + UK markets',
        labelText:   'Best Value',
        labelStyle:  'white',
        cardStyle:   'base',
      },
    ],
    dealEconomics: {
      titleItalic: 'The Deal Economics',
      titleBase:   'Your Take Home',
      description: 'One rep. One $5M placement at 6%. Here\'s what you take home.',
    },
    tableRows: [
      { label: 'Gross placement fee (6%)',                       yourBD: '$300,000',   pont: '$300,000'  },
      { label: 'Compliance staff, FINRA fees, E&O, audit, tech', yourBD: '–$280,000',  pont: '$0'        },
      { label: 'PONT subscription + fee share',                  yourBD: '–',          pont: '–$47,220'  },
      { label: 'Net to you',                                     yourBD: '~$20,000',   pont: '~$253,000', isTotal: true },
    ],
    tableHeaders: { yourBD: 'Your Own BD', pont: 'PONT Affiliate' },
  },

  // ── Lead Capture ──────────────────────────────────────────
  leadCapture: {
    eyebrow:     'Get Started',
    titleItalic: 'Ready to join',
    titleBase:   'PONT Capital?',
    description: 'Tell us a bit about your business and a member of our team will be in touch within 24 hours.',
    fields: [
      { id: 'first-name', label: 'First name',     placeholder: 'Jane',              type: 'text',  autocomplete: 'given-name'  },
      { id: 'last-name',  label: 'Last name',      placeholder: 'Smith',             type: 'text',  autocomplete: 'family-name' },
      { id: 'email',      label: 'Email address',  placeholder: 'jane@company.com',  type: 'email', autocomplete: 'email'       },
      { id: 'company',    label: 'Company',         placeholder: 'Acme Capital',      type: 'text',  autocomplete: 'organization'},
    ],
    submitLabel: 'Apply for membership →',
  },

  // ── Footer ────────────────────────────────────────────────
  footer: {
    cols: [
      {
        heading: 'Who We Serve',
        links: ['Independent Brokers', 'Boutique IBs', 'International Firms'],
      },
      {
        heading: 'Company',
        links: ['About Us', 'Pricing', 'Contact', 'FINRA Broker Check'],
      },
      {
        heading: 'Services',
        links: ['BD Sponsorship', 'Compliance Coverage', '15s-6 Chaperoning', 'FlowwOS'],
      },
    ],
    legal: `<strong>PONT Capital</strong> is a service of FlowwMarkets. FlowwMarkets is authorised and regulated by the Financial Conduct Authority (FCA) in the United Kingdom (FCA Reg. No. [TBC]) and is registered with FINRA in the United States (CRD No. [TBC]). FlowwMarkets US is the licensed broker-dealer entity underlying FlowwBD's US operations. FlowwBD provides broker-dealer sponsorship and compliance infrastructure services. All securities activities conducted by registered representatives of <strong>PONT Capital</strong> are subject to FINRA rules and applicable US federal securities laws. UK-facing activity is conducted under FlowwMarkets' FCA authorisation. This website does not constitute an offer of securities or investment advice.`,
  },

};

// ── Group Card — Floww Group Propositions ─────────────────────
content.groupCard = {
  // Swap this path to change the background image behind the diamond logos
  image: '/images/img_brands.png',
  propositions: [
    {
      name:        'Evermark',
      category:    'BD Sponsorship',
      description: 'Evermark is the broker-dealer sponsorship platform of the Floww group. It gives independent capital markets professionals — registered reps, boutique IBs, and cross-border firms — the FINRA and FCA registration they need to legally raise capital and receive placement fees, without building their own BD from scratch.',
      links: [
        { label: 'Apply for membership →', href: '#apply' },
        { label: 'How BD sponsorship works →', href: '#who-we-serve' },
      ],
    },
    {
      name:        'Floww.io',
      category:    'Infrastructure & Technology',
      description: 'Floww.io provides the technology layer that powers the entire group — FlowwOS deal rooms, the investor mobile app, engagement analytics, automated compliance workflows, fund licensing, and SPV structuring. It\'s the institutional-grade infrastructure that replaces the patchwork of PDFs, spreadsheets, and manual processes most firms still rely on.',
      links: [
        { label: 'Explore FlowwOS →', href: '#platform' },
        { label: 'Fund & SPV structuring →', href: '#' },
      ],
    },
    {
      name:        'FlowwMarkets',
      category:    'Regulatory foundation',
      description: 'FlowwMarkets is the regulated entity that sits beneath the entire group. FCA-authorised in the United Kingdom and FINRA-registered in the United States, it provides the legal and regulatory spine that makes cross-border capital markets activity possible under a single sponsorship arrangement.',
      links: [
        
      ],
    },
  ],
};
