import type { Metadata } from 'next';
import ToolsHub from '@/components/tools/ToolsHub';
import DigitalCalculators from '@/components/tools/DigitalCalculators';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, AUTHOR_NAME, AUTHOR_URL } from '@/lib/site-config';

const PAGE_URL = `${SITE_URL}/tools`;

export const metadata: Metadata = {
  title: 'Kisan Tools: MSP Hisaab, PM-Kisan Jaanch',
  description:
    'MSP par fasal ka hisaab, layak jaanch aur kist checklist ek jagah. Bina Aadhaar ya OTP maange. Asli kaam sirf pmkisan.gov.in par hota hai.',
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  creator: AUTHOR_NAME,
  robots: { index: true, follow: true },
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: 'Kisan Tools: MSP Hisaab, PM-Kisan Jaanch',
    description:
      'Fasal ka MSP hisaab aur PM-Kisan jaanch, bina Aadhaar maange. Asli kaam official portal par.',
    locale: 'hi_IN',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `Kisan Tools – ${SITE_NAME}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kisan Tools: MSP Hisaab, PM-Kisan Jaanch',
    description: 'Muft kisan tools, bina Aadhaar maange. Asli kaam official pmkisan.gov.in par.',
    site: '@kisanstatus',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Kisan Tools — MSP Hisaab aur PM-Kisan Layak Jaanch',
    url: PAGE_URL,
    description:
      'MSP income hisaab, PM-Kisan eligibility self-check aur kist se pehle ki checklist. Koi Aadhaar ya personal jaankari nahi maangi jati; official kaam pmkisan.gov.in par hota hai.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Kisan Tools', item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <DigitalCalculators />
      <ToolsHub />
    </>
  );
}
