import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, SITE_NAME, SUPPORT_EMAIL, DEFAULT_OG_IMAGE } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Editorial Policy — Jaankari Kaise Check Hoti Hai',
  description:
    'KisanStatus par har yojana, kist date aur rate official source se check karke likha jata hai. Galti mile to kaise batayein, aur hum kya kabhi nahi karte — OTP ya paisa kabhi nahi maangte.',
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
  openGraph: {
    title: `Editorial Policy - ${SITE_NAME}`,
    description: 'Jaankari kaise verify hoti hai, galti kaise sudharti hai.',
    type: 'website',
    url: `${SITE_URL}/editorial-policy`,
    siteName: SITE_NAME,
    locale: 'hi_IN',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${SITE_NAME} Editorial Policy`, type: 'image/webp' }],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Editorial Policy', item: `${SITE_URL}/editorial-policy` },
  ],
};

export default function EditorialPolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="bg-[var(--color-primary)] py-10">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-bold">Editorial Policy</span>
          </nav>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-2">
            Jaankari kaise check hoti hai
          </h1>
          <p className="text-green-200 text-sm">12 December 2026 ko aakhri baar update kiya gaya</p>
        </div>
      </div>

      <div className="container-site max-w-3xl py-10 space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Pehle official source, phir article</h2>
          <p>
            Kist ki date ho, MSP ka rate ho ya kisi khaad ki keemat — hum pehle wohi kagaz dekhte hain
            jahan se baat nikli hai: PM Kisan portal, PIB ki release, mantralaya ki suchna ya IFFCO ki
            price list. Kisi doosri website ya video se uthakar date aage badhana hamara tareeqa nahi hai.
            Jahan official date aayi hi nahi hoti, wahan saaf likhte hain ki date abhi ghoshit nahi hui —
            andaza hai to andaza keh kar, pakki khabar bana kar nahi.
          </p>
          <p className="mt-3">
            Rate aur date wale pages par source ka naam aur check karne ki tareekh di jaati hai, taaki aap
            khud bhi wahi kagaz khol kar mila sakein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Galti mile to bata dijiye</h2>
          <p>
            Portal ke niyam badalte rehte hain, isliye kabhi purani baat page par reh bhi sakti hai.
            Kuch galat dikhe to{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 dark:text-green-400 font-semibold hover:underline">
              {SUPPORT_EMAIL}
            </a>{' '}
            par page ka link bhej dijiye. Sahi jaankari milte hi page sudhaar diya jata hai, aur badi
            galti ho to sudhaar ki tareekh bhi page par dikhayi jaati hai.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Hum kya kabhi nahi karte</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Aadhaar number, OTP ya bank detail kabhi nahi maangte. Status check sirf official portal pmkisan.gov.in par hota hai, aur woh bilkul muft hai.</li>
            <li>Kisi yojana mein naam dalwane ya kist dilwane ke badle paisa kabhi nahi lete. Aisa koi maange to woh dhokha hai.</li>
            <li>Yeh sarkari website nahi hai. Hum kisanon ke liye guide likhte hain; aakhri faisla hamesha official portal aur sambandhit vibhag ka hota hai.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Photo aur calculator</h2>
          <p>
            Articles mein asli kheton ki photo lagti hai, muft licence wali, halki editing aur site ke
            logo ke saath. Calculator sirf hisaab samjhane ke liye hain — bank ka asal byaaj, premium ya
            bhugtan hamesha bank aur portal ke record se hi pakka hota hai.
          </p>
        </section>
      </div>
    </>
  );
}
