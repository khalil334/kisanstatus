export type Yojana2026ArticleMeta = {
  slug: string;
  mainKeyword: string;
  readonly secondaryKeywords: readonly string[];
  title: string;
  description: string;
  ogTitle: string;
  component: string;
  officialPortal: string;
  published: string;
  modified: string;
  readTime: string;
  ogImage?: string;
  /** 18-Aug-2026 burst article: de-indexed pending human rewrite (see docs/spam-hit/04-page-level-audit.md) */
  noindex?: boolean;
  readonly relatedPaths: readonly string[];
};

export const YOJANA_2026_ARTICLES: readonly Yojana2026ArticleMeta[] = [
  {
    slug: 'fasal-bima-claim-status-check',
    mainKeyword: 'fasal bima claim status check',
    secondaryKeywords: [
      'pmfby claim status',
      'fasal bima ka paisa kab aayega',
      'pmfby application status check',
      'fasal bima claim reject kyu hota hai',
      'crop insurance claim status online',
      'pmfby 72 hours rule',
      'fasal bima complaint number 14447',
      'fasal bima claim kitne din me aata hai',
    ],
    title: 'Fasal Bima Claim Status: 72 Ghante Rule',
    description:
      'December 2026: Rabi enrollment ki aakhri tareekh aur claim ki 72 ghante wali ghadi alag hai. pmfby.gov.in par status, reject ke karan aur 14447 se complaint ka rasta.',
    ogTitle: 'Fasal Bima Claim Status: Paisa Kab Aur Kaise Milega',
    component: 'FasalBimaClaimStatusCheck',
    officialPortal: 'https://pmfby.gov.in',
    published: '2026-08-18T07:33:52+05:30',
    modified: '2026-12-18T10:30:00+05:30',
    ogImage: '/images/articles/pmfby-crop-insurance-2026/hero-image.webp',
    readTime: '12 min read',
    relatedPaths: ['/articles/PmfbyCropInsurance2026', '/calculator/pmfby-premium'],
  },
  {
    slug: 'kisan-karj-mafi-list-all-states',
    mainKeyword: 'kisan karj mafi 2026',
    secondaryKeywords: [
      'karj mafi 2026 all state list',
      'kisan karj mafi list kaise dekhe',
      'maharashtra karjmafi yojana 2026',
      'up kisan rin mochan yojana',
      'telangana rythu runa mafi status',
      'karj mafi yojana sach ya jhooth',
      'kcc loan maaf kaise hota hai',
      'karj mafi fake list website',
    ],
    title: 'Kisan Karj Mafi 2026: Maharashtra List, OTS',
    description:
      'December 2026: Maharashtra mein chaar waiver list ke baad pehli OTS list aa gayi, naam branch/society ki list mein dekho. Koi national scheme nahi — Telangana, UP ki asli sthiti bhi.',
    ogTitle: 'Kisan Karj Mafi 2026: Kis State Me Sach Me Chal Rahi Hai',
    component: 'KisanKarjMafiAllStates',
    officialPortal: 'https://sahakarayukta.maharashtra.gov.in',
    published: '2026-08-18T15:43:47+05:30',
    modified: '2026-12-22T11:14:00+03:00',
    ogImage: '/images/kisan-credit-card-apply-online-hero.webp',
    readTime: '13 min read',
    relatedPaths: [
      '/rajya-yojana/state-kisan-yojana-list-all-states-2026',
      '/articles/KisanCreditCardOnlineApply2026',
      '/articles/KisanRinKahaSeLe2026',
    ],
  },
  {
    slug: 'pm-kisan-khad-yojana-11000-sach',
    mainKeyword: 'pm kisan khad yojana',
    secondaryKeywords: [
      'pm kisan khad yojana 11000',
      'khad yojana registration sach ya jhooth',
      'fertilizer subsidy kaise milti hai',
      'urea subsidy per bag',
      'pm kisan khad yojana apply online fake',
      'khad yojana form fraud',
      'fertilizer dbt kya hai',
    ],
    title: 'PM Kisan Khad Yojana ₹11,000: Sach Kya Hai',
    description:
      'December 2026: sarkar ne phir kaha urea ₹266.50, DAP ₹1,350 — subsidy bori par milti hai, khaate mein ₹11,000 nahi aayenge. Rumor ka sach aur fake form se bachaav.',
    ogTitle: 'PM Kisan Khad Yojana ₹11,000: Sach Kya Hai',
    component: 'PmKisanKhadYojanaSach',
    officialPortal: 'https://pmkisan.gov.in',
    published: '2026-08-18T18:47:43+05:30',
    modified: '2026-12-22T11:47:00+03:00',
    ogImage: '/images/nano-dap-buy-online-fertilizer.webp',
    readTime: '11 min read',
    relatedPaths: [
      '/articles/PmKisanMasterGuide2026',
      '/articles/PmfbyCropInsurance2026',
      '/articles/PmKisanBeneficiaryList2026',
    ],
  },
  {
    slug: 'pm-kisan-helpline-155261',
    mainKeyword: 'pm kisan helpline number',
    secondaryKeywords: [
      'pm kisan helpline 155261',
      'pm kisan complaint number',
      'pm kisan toll free number',
      'pm kisan kist nahi aayi complaint',
      'pmkisan-ict@gov.in email',
      'pm kisan grievance kaise kare',
      'pm kisan helpdesk query form',
    ],
    title: 'PM Kisan Helpline 155261: Complaint Guide',
    description:
      'Kist atki hai? 155261 aur 011-24300606 par kab call karein, eKYC CSC par, land seeding tehsil me, NPCI bank me. Aur complaint escalate karne ka rasta.',
    ogTitle: 'PM Kisan Helpline 155261: Complaint Kaise Aur Kahan Karein',
    component: 'PmKisanHelpline155261',
    officialPortal: 'https://pmkisan.gov.in',
    published: '2026-08-18T10:23:28+05:30',
    modified: '2026-11-08T16:13:00+05:30',
    readTime: '10 min read',
    relatedPaths: [
      '/articles/PmKisanPaymentFailedFix2026',
      '/articles/PmKisanEkycOnline2026',
      '/articles/PmKisanStateNodalOfficerList',
    ],
  },
  {
    slug: 'mgnrega-pashu-shed-yojana',
    mainKeyword: 'mgnrega pashu shed yojana',
    secondaryKeywords: [
      'pashu shed yojana online apply',
      'pashu shed yojana 1.60 lakh',
      'mgnrega cattle shed scheme',
      'pashu shed yojana gram panchayat',
      'nrega pashu shed kaise banwaye',
      'pashu shed yojana job card',
      'gaay bhains shed subsidy',
    ],
    title: 'Pashu Shed Yojana: VB-G RAM G Me Shed',
    description:
      'December 2026: MGNREGA ab VB-G RAM G hai, shed phir bhi mil sakta hai. Gram sabha plan me naam, job card, asli amount aur online form wale fraud se bachaav.',
    ogTitle: 'MGNREGA Pashu Shed Yojana: ₹1.6 Lakh Tak, Asli Process',
    component: 'MgnregaPashuShedYojana',
    officialPortal: 'https://nrega.nic.in',
    published: '2026-08-18T08:42:59+05:30',
    modified: '2026-12-21T10:47:18+03:00',
    ogImage: '/images/kisanguides/goat-farming-shed-construction.webp',
    readTime: '11 min read',
    relatedPaths: [
      '/articles/bakri-palan-yojana-nlm-subsidy',
      '/articles/murgi-palan-loan-nlm-subsidy',
      '/articles/dairy-farm-loan-without-collateral',
    ],
  },
  {
    slug: 'pashu-kisan-credit-card-apply',
    mainKeyword: 'pashu kisan credit card',
    secondaryKeywords: [
      'pashu kisan credit card apply',
      'pashu kcc loan kitna milta hai',
      'pashu kisan credit card haryana',
      'kcc for animal husbandry',
      'bhains par loan kitna milta hai',
      'pashu loan bina zameen ke',
      'pashu kcc interest rate 4 percent',
      'pashu kisan credit card documents',
    ],
    title: 'Pashu Kisan Credit Card: ₹2 Lakh Bina Guarantee',
    description:
      'December 2026: ₹5 lakh seema ki ghoshna ho chuki, bankon par abhi ₹3 lakh (sirf pashupalan ₹2 lakh) lagu hai. Bhains-gaay per pashu limit, 4% byaaj ka math, JanSamarth rasta.',
    ogTitle: 'Pashu Kisan Credit Card: ₹3 Lakh Tak Loan, Bina Zameen Ke Bhi',
    component: 'PashuKisanCreditCard',
    officialPortal: 'https://pashudhanharyana.gov.in',
    published: '2026-08-18T12:39:21+05:30',
    modified: '2026-12-22T12:23:00+03:00',
    ogImage: '/images/articles/loan-mandi-pashupalan/bihar-pashupalan-loan-yojana/doodh-center.webp',
    readTime: '12 min read',
    relatedPaths: [
      '/articles/KisanCreditCardOnlineApply2026',
      '/articles/dairy-farm-loan-without-collateral',
      '/articles/sbi-dairy-loan-interest-rate',
    ],
  },
];

export const LIVE_YOJANA_2026_ARTICLES = YOJANA_2026_ARTICLES;

export const YOJANA_2026_MAP: Readonly<Record<string, Yojana2026ArticleMeta>> = Object.freeze(
  Object.fromEntries(YOJANA_2026_ARTICLES.map((a) => [a.slug, a])),
);

export function getYojana2026Article(slug: string): Yojana2026ArticleMeta | undefined {
  return YOJANA_2026_MAP[slug];
}
