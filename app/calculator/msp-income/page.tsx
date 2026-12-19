import type { Metadata } from 'next';
import MSPIncomeCalcPage from '@/components/calculators/MSPIncomeCalcPage';
import { AUTHOR_NAME, AUTHOR_URL } from '@/lib/site-config';

const DOMAIN = 'https://kisanstatus.com';
const PAGE_URL = `${DOMAIN}/calculator/msp-income`;

export const metadata: Metadata = {
  title: 'MSP Calculator: Gehun ₹2610, Dhan ₹2441 Rate',
  description: 'Gehun MSP ₹2,610 (Rabi 2027-28), dhan ₹2,441 (Kharif 2026-27), sarson ₹6,613. Quintal daalo, MSP par kitna paisa banta hai turant jaano. Free calculator.',
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  creator: AUTHOR_NAME,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'MSP Calculator: Gehun ₹2610, Dhan ₹2441 Rate',
    description: 'Gehun ₹2,610, dhan ₹2,441, sarson ₹6,613 per quintal. Apni fasal ka MSP hisaab turant lagayen.',
    type: 'website',
    url: PAGE_URL,
    siteName: 'KisanStatus.com',
    locale: 'hi_IN',
    images: [{ url: `${DOMAIN}/og-image.webp`, width: 1200, height: 630, alt: 'MSP Income Calculator – KisanStatus.com' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MSP Calculator: Gehun ₹2610, Dhan ₹2441',
    description: 'Gehun ₹2,610, dhan ₹2,441, sarson ₹6,613 per quintal — MSP hisaab turant lagayen.',
    site: '@kisanstatus',
    images: [`${DOMAIN}/og-image.webp`],
  },
};

export default function Page() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'MSP Income Calculator',
    url: PAGE_URL,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    description: 'Kharif 2026-27 aur Rabi 2027-28 ke official MSP rates par fasal ki keemat ka hisaab.',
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
      { '@type': 'ListItem', position: 3, name: 'MSP Income Calculator', item: PAGE_URL },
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
      <MSPIncomeCalcPage />
    </>
  );
}
