import type { Metadata } from 'next';
import HomeContent from '@/components/HomeContent';
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  LOGO_URL,
} from '@/lib/site-config';

const HOME_TITLE = `PM Kisan 25vi Kist, Status Check, eKYC Guide | ${SITE_NAME}`;
const HOME_DESCRIPTION =
  'PM Kisan 25vi kist ki taaza jaankari, status check ka sahi tareeqa, eKYC aur beneficiary list guide — aasan Hindi mein, sarkari portal ke seedhe link ke saath.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // absolute: HOME_TITLE already carries the brand; the layout template
  // would otherwise append "- KisanStatus" a second time.
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  creator: AUTHOR_NAME,
  publisher: SITE_NAME,
  category: 'Agriculture & Farming',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'hi-IN': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Complete Agriculture & Farming Resource Portal`,
        type: 'image/webp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@kisanstatus',
    creator: '@kisanstatus',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'IN',
    'geo.placename': 'India',
  },
};

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${SITE_URL}#website`,
            url: SITE_URL,
            name: SITE_NAME,
            description: HOME_DESCRIPTION,
            inLanguage: 'hi-IN',
            publisher: {
              '@id': `${SITE_URL}#organization`,
            },
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
              },
              'query-input': 'required name=search_term_string',
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}#webpage`,
            url: SITE_URL,
            name: `PM Kisan Status & Farming Guides 2026 | ${SITE_NAME}`,
            description: HOME_DESCRIPTION,
            inLanguage: 'hi-IN',
            isPartOf: {
              '@id': `${SITE_URL}#website`,
            },
            about: {
              '@id': `${SITE_URL}#organization`,
            },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: DEFAULT_OG_IMAGE,
              width: 1200,
              height: 630,
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'PM Kisan 25vi Kist Kab Aayegi',
                  url: `${SITE_URL}/articles/hi/pm-kisan-25vi-kist`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'PM Kisan eKYC Guide',
                  url: `${SITE_URL}/articles/PmKisanEkycOnline2026`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'Farming Calculators',
                  url: `${SITE_URL}/calculator`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: 'KCC Loan Apply',
                  url: `${SITE_URL}/articles/KisanCreditCardOnlineApply2026`,
                },
                {
                  '@type': 'ListItem',
                  position: 5,
                  name: 'Tractor Subsidy',
                  url: `${SITE_URL}/articles/KisanTractorLoan2026`,
                },
                {
                  '@type': 'ListItem',
                  position: 6,
                  name: 'PM Kisan Maandhan Registration 2026',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-registration-2026`,
                },
                {
                  '@type': 'ListItem',
                  position: 7,
                  name: 'PM Kisan Maandhan Eligibility & Documents',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-eligibility-documents`,
                },
                {
                  '@type': 'ListItem',
                  position: 8,
                  name: 'PM Kisan Maandhan Pension Calculator',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-pension-calculator`,
                },
                {
                  '@type': 'ListItem',
                  position: 9,
                  name: 'PM Kisan Maandhan Withdrawal & Refund Rules',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-withdrawal-refund-rules`,
                },
                {
                  '@type': 'ListItem',
                  position: 10,
                  name: 'PM Kisan Maandhan Auto Debit Ka Sach',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-auto-debit-poora-sach`,
                },
                {
                  '@type': 'ListItem',
                  position: 11,
                  name: 'PM Kisan Maandhan Status Check Online',
                  url: `${SITE_URL}/maandhan/pm-kisan-maandhan-status-check-online`,
                },
              ],
            },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['h1', 'h2', '.hero-description'],
            },
            publisher: {
              '@type': 'Organization',
              '@id': `${SITE_URL}#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              logo: {
                '@type': 'ImageObject',
                url: LOGO_URL,
                width: 512,
                height: 512,
              },
            },
          }),
        }}
      />
      <HomeContent />
    </>
  );
}
