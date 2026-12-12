import type { Metadata } from 'next';
import QuickStatusChecker from '@/components/calculators/QuickStatusChecker';
import { AUTHOR_NAME, AUTHOR_URL } from '@/lib/site-config';

const DOMAIN = 'https://kisanstatus.com';
const PAGE_URL = `${DOMAIN}/calculator/quick-status-check`;

export const metadata: Metadata = {
  title: 'PM Kisan Status Check — Official Portal Par',
  description: 'PM Kisan status sirf official pmkisan.gov.in par check karein. Yahan Aadhaar ya OTP nahi maanga jata — seedha sarkari portal ka button hai.',
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  creator: AUTHOR_NAME,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'PM Kisan Status Check — Official Portal Par',
    description: 'Bina yahan Aadhaar daale seedha official portal par status check karein.',
    type: 'website',
    url: PAGE_URL,
    siteName: 'KisanStatus.com',
    locale: 'hi_IN',
    images: [{ url: `${DOMAIN}/og-image.webp`, width: 1200, height: 630, alt: 'PM Kisan Status Check Tool – KisanStatus.com' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PM Kisan Status Check 2026',
    description: 'Bina yahan Aadhaar daale seedha official portal par status check karein.',
    site: '@kisanstatus',
    images: [`${DOMAIN}/og-image.webp`],
  },
};

export default function Page() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PM Kisan Status Check Tool',
    url: PAGE_URL,
    description: 'PM Kisan status check ke liye official portal ka seedha rasta. Yahan koi Aadhaar ya OTP nahi maanga jata.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: DOMAIN },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: `${DOMAIN}/calculator` },
      { '@type': 'ListItem', position: 3, name: 'PM Kisan Status Check', item: PAGE_URL },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <QuickStatusChecker />
    </>
  );
}
