import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IB, WB, SH, RelatedArticles, AuthorBox, BottomNav, Disclaimer, FAQBlock, fmtDate } from '@/components/ArticleShared';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME, OFFICIAL_PORTALS } from '@/lib/site-config';

const PUBLISHED = '2026-12-24T15:24:00+05:30';
const MODIFIED = '2026-12-24T15:24:00+05:30';

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-green-700 dark:text-green-400 underline underline-offset-2 decoration-dotted">
      {children}
    </a>
  );
}

const RELATED = [
  { slug: 'AgriStackKyaHai2026', title: 'Farmer ID / AgriStack Kya Hai' },
  { slug: 'PmKisanEkycOnline2026', title: 'PM Kisan eKYC Guide' },
  { slug: 'PmKisanMasterGuide2026', title: 'PM Kisan Master Guide' },
];

const FAQS_DATA = [
  {
    q: 'Assam mein Farmer ID link na ho to 25vi kist ruk jayegi kya?',
    a: 'Is baat ka koi official elaan humne nahi dekha. Assam ke Krishi Mantri ne 20 December 2026 ko jo chetaavni di, wo aane wali 26vi kist ke baare mein thi — unke mutabiq lagbhag 8.5 lakh kisanon ka Farmer ID abhi PM-Kisan se link nahi hai aur samay par link na ho to wo 26vi kist se chook sakte hain. 25vi kist ki official date bhi abhi announce nahi hui hai, isliye kisi date ya rok ke dawe par bharosa mat karo.',
  },
  {
    q: 'Farmer ID banane ki aakhri tareekh kya hai?',
    a: 'Poore Assam ke liye ek hi official last date wala notice humne 24 December 2026 tak nahi dekha. Jo tareekhein khabron mein aayi hain wo jila-star ke target hain: Bajali mein 10 February 2027, Bongaigaon mein 15 February 2027 aur Dhubri ke bache hue registration ke liye 31 January 2027. Apne jile ki sahi sthiti CSC ya Krishi daftar se confirm kar lo.',
  },
  {
    q: 'Assam Farmer ID kahan banta hai, fees kitni hai?',
    a: 'Assam ka official Farmer Registry portal asfr.agristack.gov.in hai — wahan Farmer login se khud registration ka rasta milta hai. Jise online mein dikkat ho, wo nazdeeki CSC ya Krishi Vibhag ke daftar se madad le sakta hai, mantri ne bhi yahi rasta bataya hai. Aadhaar se juda mobile aur zameen ke kagaz (jamabandi/patta vivaran) saath rakho. Aadhaar ya OTP sirf .gov.in portal par hi dalo, kisi aur website ya phone par nahi.',
  },
  {
    q: 'Mera Farmer ID bana hai, phir bhi link check kaise karun?',
    a: 'Pehle asfr.agristack.gov.in par apna enrollment status dekho — ID bana hona aur PM-Kisan se link hona do alag baatein ho sakti hain. Phir pmkisan.gov.in par Know Your Status mein eKYC, land seeding aur bank seeding ki sthiti bhi dekh lo. Kahin gadbad dikhe to CSC ya jile ke Krishi daftar mein jaakar record sudharwao; ghar baithe OTP kisi ko mat do.',
  },
];

export default function AssamFarmerIdPmKisanLink2026({ article }: { article: ArticleMeta }) {
  return (
    <>
      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">Assam Farmer ID</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Assam • Farmer Registry</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            Assam Farmer ID PM-Kisan Se Link: 8.5 Lakh Kisan Baaki, Jila Target Feb 2027 Tak
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>4 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl pt-6">
        <figure className="overflow-hidden rounded-xl border border-[var(--color-border)] shadow-sm">
          <Image
            src={article.ogImage || '/images/articles/agristack-kya-hai/infographic.webp'}
            alt="AgriStack Farmer ID — Assam mein PM-Kisan se link karne ki jaankari"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '400px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <figcaption className="px-4 py-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-card)]">
            Farmer ID banna ek kadam hai, use PM-Kisan record se link karna doosra — Assam mein doosra wala kaam hi peeche hai.
          </figcaption>
        </figure>
      </div>

      <div className="container-site max-w-3xl py-8">
        <p className="text-[var(--color-text)] text-base leading-relaxed mb-4">
          Assam mein PM-Kisan lene wale takreeban <strong>19 lakh</strong> kisan hain. Unmein se sirf
          lagbhag <strong>10.5 lakh</strong> ka Farmer ID scheme se link ho paya hai — baaki{' '}
          <strong>8.5 lakh</strong> ke aas-paas abhi bache hain. Ye aankde kisi afwaah ke nahi hain;
          rajya ke Krishi Mantri Pijush Hazarika ne 20 December 2026 ko Dhubri mein review baithak ke
          baad khud ye baat kahi, aur saath mein chetaavni bhi di ki samay par link na hua to ye kisan
          aane wali <strong>26vi kist</strong> se chook sakte hain (
          <Src href="https://www.indiatodayne.in/assam/video/85-lakh-assam-farmers-yet-to-link-ids-with-pm-kisan-may-miss-26th-instalment-minister-pijush-hazarika-1490032-2026-12-20">India Today NE, 20 Dec</Src>).
        </p>
        <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
          Ek baat yahin saaf kar dein: mantri ne 26vi kist ki baat ki hai, 25vi ki nahi. 25vi kist ki
          official date abhi tak announce nahi hui hai, aur &quot;Farmer ID nahi to 25vi ruk jayegi&quot;
          jaisa koi kendriya elaan humne nahi dekha. Darr wale message aayenge, unpar nahi — neeche wale
          target aur official portal par dhyaan do.
        </p>

        <section className="mb-8">
          <SH>Tareekh Ek Nahi Hai — Jile Ke Hisaab Se Alag Target Hain</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            19–20 December ko mantri ne kai jilon mein review baithakein keen, aur har jagah adhikariyon
            ko alag samay-seema di gayi. Bajali mein registration lagbhag 76% tak pahuncha tha, wahan{' '}
            <strong>10 February 2027</strong> tak 100% ka target rakha gaya (
            <Src href="https://www.newkerala.com/news/a/assam-pijush-hazarika-reviews-agriculture-irrigation-schemes-bajali-481.htm">ANI report, 20 Dec</Src>).
            Bongaigaon mein registry ka kaam 77.32% bataya gaya aur wahan{' '}
            <strong>15 February 2027</strong> tak poora karne ka nirdesh mila. Dhubri mein 89,114 kisan
            register ho chuke the, bache hue registration ke liye{' '}
            <strong>31 January 2027</strong> ki seema rakhi gayi (
            <Src href="https://timesofindia.indiatimes.com/city/guwahati/pijush-reviews-farm-schemes-sets-jan-31-deadline-for-farmer-registration-in-dhubri/articleshow/136931990.cms">Times of India, 22 Dec</Src>).
          </p>
          <div className="overflow-x-auto my-5 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <tbody>
                <tr className="bg-[var(--color-card)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)] w-40">Dhubri</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Bacha registration 31 Jan 2027 tak — review mein diya gaya target</td>
                </tr>
                <tr className="bg-[var(--color-bg-alt)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Bajali</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">10 Feb 2027 tak 100% Farmers&apos; ID registration (abhi ~76%)</td>
                </tr>
                <tr className="bg-[var(--color-card)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Bongaigaon</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">15 Feb 2027 tak registry poori (abhi 77.32% bataya gaya)</td>
                </tr>
                <tr className="bg-[var(--color-bg-alt)]">
                  <td className="p-3 font-bold text-xs text-[var(--color-text)]">Poora Assam</td>
                  <td className="p-3 text-xs text-[var(--color-text-muted)]">Ek hi rajya-vyapi last date ka official notice 24 Dec tak nahi mila</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Matlab ye ki internet par ghoom rahi &quot;15 February aakhri tareekh&quot; wali baat asal
            mein Bongaigaon ke target se uthi hai — use poore rajya ki pakki deadline mat samajh baitho.
            Tumhare jile ka target alag ho sakta hai, aur adhikariyon ko diya gaya target aur kisan ke
            liye band hone wali tareekh bhi ek hi cheez nahi hoti. Sahi sthiti apne CSC ya Krishi daftar
            se milegi.
          </p>
        </section>

        <IB>
          Kaam ki baat sirf itni hai: agar tum Assam ke PM-Kisan labharthi ho aur Farmer ID abhi tak link
          nahi hai, to February ka intezaar mat karo. Portal par status dekho, gadbad ho to CSC jaao —
          ye kaam aaj bhi ho sakta hai, aakhri hafte ki bheed mein fasna zaroori nahi.
        </IB>

        <section className="mb-8 mt-8">
          <SH>Link Karne Ka Asal Rasta</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Assam ka official Farmer Registry portal <strong>asfr.agristack.gov.in</strong> hai — ye
            AgriStack vyavastha ka rajya wala hissa hai. Wahan Farmer login chun kar naya account banane
            aur enrollment status dekhne ke option milte hain. Aadhaar se juda mobile number haath mein
            rakho, kyunki OTP usi par aata hai, aur zameen ke kagaz — jamabandi ya patta ka vivaran —
            pehle se nikaal kar rakho taaki record jodte waqt rukna na pade. Online mein atak jao to
            nazdeeki CSC ya Krishi Vibhag ka daftar hi sahi jagah hai; mantri ne bhi kisanon ko yahi
            rasta sujhaya hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ek aam galti ye hoti hai ki kisan ID ban jaane ko hi kaam poora samajh leta hai. Dhubri ki
            baithak mein ye bhi saamne aaya ki wahan 16,161 labharthiyon ka Aadhaar authentication hi
            pending tha. Isliye ID ke baad pmkisan.gov.in par apna status bhi dekh lo — eKYC, land
            seeding aur bank seeding, teeno saaf hone chahiye. Teeno ka matlab{' '}
            <Link href="/articles/AgriStackKyaHai2026" className="text-green-700 dark:text-green-400 underline font-medium">hamari Farmer ID guide</Link>{' '}
            mein alag se samjhaya hai.
          </p>
          <div className="mt-5 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
            <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-1">Official Portal Par Hi Kaam Karo</p>
            <p className="text-xs text-green-700 dark:text-green-400 mb-3">Farmer ID ke liye Assam ka sarkari portal, aur PM-Kisan status/eKYC ke liye pmkisan.gov.in. Aadhaar ya OTP sirf inhi .gov.in websites par dalna hai — is website par kabhi nahi, hum maangte bhi nahi.</p>
            <div className="grid gap-2 sm:grid-cols-3">
              <a href="https://asfr.agristack.gov.in" target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg text-center shadow-md transition-colors">
                Assam Farmer Registry →
              </a>
              <a href={OFFICIAL_PORTALS.pmkisanStatus} target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-white dark:bg-green-900 hover:bg-green-100 text-green-800 dark:text-green-200 text-sm font-bold rounded-lg text-center border border-green-600 transition-colors">
                PM-Kisan Status →
              </a>
              <a href={OFFICIAL_PORTALS.pmkisanEkyc} target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-white dark:bg-green-900 hover:bg-green-100 text-green-800 dark:text-green-200 text-sm font-bold rounded-lg text-center border border-green-600 transition-colors">
                eKYC Karo →
              </a>
            </div>
          </div>
        </section>

        <WB>
          <strong>Thagi se bacho:</strong> Farmer ID ke naam par milte-julte naam wali nakli websites
          aur &quot;link karwane&quot; ke phone aam hain. Sarkari portal ka pata .gov.in par khatam
          hota hai — asfr.agristack.gov.in. Koi phone par OTP, bank vivaran ya fees maange to samajh lo
          wo sarkari aadmi nahi hai. Shikayat ke liye PM-Kisan helpline <strong>155261</strong> hai.
        </WB>

        <section className="mb-8 mt-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Aam Sawaal
          </h2>
          <FAQBlock faqs={FAQS_DATA} caption="Assam Farmer ID PM-Kisan Link FAQ" />
        </section>

        <section className="my-8 p-5 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl">
          <h2 className="text-base font-black text-[var(--color-text)] mb-3">Sources</h2>
          <ul className="text-xs text-[var(--color-text-muted)] space-y-2 list-disc list-inside">
            <li><Src href="https://www.indiatodayne.in/assam/video/85-lakh-assam-farmers-yet-to-link-ids-with-pm-kisan-may-miss-26th-instalment-minister-pijush-hazarika-1490032-2026-12-20">India Today NE, 20 December 2026</Src> — 19 lakh labharthi, 10.5 lakh link, 8.5 lakh baaki; 26vi kist par mantri ki chetaavni</li>
            <li><Src href="https://www.newkerala.com/news/a/assam-pijush-hazarika-reviews-agriculture-irrigation-schemes-bajali-481.htm">ANI via New Kerala, 20 December 2026</Src> — Bajali ~76% registration, 10 February tak 100% target; Barpeta mein PM-Kisan link par zor</li>
            <li><Src href="https://timesofindia.indiatimes.com/city/guwahati/pijush-reviews-farm-schemes-sets-jan-31-deadline-for-farmer-registration-in-dhubri/articleshow/136931990.cms">Times of India, 22 December 2026</Src> — Dhubri 89,114 register, 31 January 2027 target, 16,161 Aadhaar authentication pending</li>
            <li><Src href="https://newire.in/articles/assam-minister-orders-faster-farm-registration-and-irrigation-revamp-in-bongaigaon">NEWire, 20 December 2026</Src> — Bongaigaon registry 77.32%, 15 February 2027 target</li>
            <li><Src href="https://asfr.agristack.gov.in">asfr.agristack.gov.in</Src> — Assam Farmer Registry ka official portal</li>
          </ul>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mt-3">
            Last verified: {fmtDate(MODIFIED)}. KisanStatus ek independent information website hai, koi
            sarkari vibhag nahi. Jila target review baithakon ki reports se hain; apne jile ki antim
            sthiti CSC ya Krishi daftar se confirm karo.
          </p>
        </section>

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="AssamFarmerIdPmKisanLink2026" />
        <BottomNav extraLinks={[
          { href: '/articles/AgriStackKyaHai2026', l: 'Farmer ID' },
          { href: '/articles/PmKisanEkycOnline2026', l: 'eKYC Guide' },
          { href: '/tools', l: 'Tools' },
        ]} />
        <Disclaimer k="AssamFarmerIdPmKisanLink2026" />
      </div>
    </>
  );
}
