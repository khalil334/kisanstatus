import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IB, WB, SH, RelatedArticles, AuthorBox, BottomNav, Disclaimer, FAQBlock, fmtDate } from '@/components/ArticleShared';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME, OFFICIAL_PORTALS } from '@/lib/site-config';

const PUBLISHED = '2026-12-21T15:19:00+05:30';
const MODIFIED = '2026-12-21T15:19:00+05:30';

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-green-700 dark:text-green-400 underline underline-offset-2 decoration-dotted">
      {children}
    </a>
  );
}

const RELATED = [
  { slug: 'up-pm-kisan-ruki-kist-campaign-december-2026', title: 'UP Ruki Kist Campaign 23-30 Dec' },
  { slug: 'AgriStackKyaHai2026', title: 'Farmer ID / AgriStack Kya Hai' },
  { slug: 'PmKisanEkycOnline2026', title: 'PM Kisan eKYC Guide' },
];

const FAQS_DATA = [
  {
    q: 'UP Mukhyamantri Kisan Kalyan Yojana mein ₹5,000 kab aayega?',
    a: 'Abhi koi payment date official tor par notify nahi hui hai. 17 December 2026 ke supplementary budget mein is yojana ke liye ₹12,500 crore ka provision confirm hai, aur 20 December ko BJP UP ke post mein har paatr kisan ko DBT se ₹5,000 dene ki baat kahi gayi. Lekin sarkari guidelines, eligibility aur tareekh wala GO abhi aana baaki hai — isliye koi date pakki mat samjho.',
  },
  {
    q: 'Kya ye MP wali CM Kisan Kalyan Yojana hi hai?',
    a: 'Nahi, naam milta-julta hai lekin ye alag hai. Madhya Pradesh wali yojana wahan ke kisano ko saalana ₹6,000 deti hai aur uska portal SAARA hai. Ye khabar Uttar Pradesh ki hai, jahan budget provision abhi hua hai aur niyam aane baaki hain. UP ke kisan MP wale portal par kuch check na karein.',
  },
  {
    q: '₹5,000 ke liye abhi kahan apply karna hai?',
    a: 'Abhi kahin apply karne ki official hidayat nahi aayi hai — na alag portal announce hua, na form. Jo kaam abhi asal mein kaam ka hai, wo hai apni Farmer Registry / Farmer ID ki sthiti official UP portal upfr.agristack.gov.in par dekh lena, kyunki reports isi registration ko is madad se jod rahi hain. Koi website abhi is yojana ka form bharne ko kahe to savdhan raho.',
  },
  {
    q: 'Kya ye paisa PM-Kisan ki kist se alag hoga?',
    a: 'Reports ke mutabiq haan — ye UP sarkar ki apni yojana hai, kendra ki PM-Kisan Samman Nidhi (saalana ₹6,000) se alag. Lekin dono ka fayda ek saath milega ya nahi, aur paatrata ki shartein kya hongi, ye final guidelines se hi saaf hoga. Tab tak kul rakam jod kar pakka hisaab mat banao.',
  },
  {
    q: 'Meri Farmer ID bani hai ya nahi, kaise pata karun?',
    a: 'UP ke official Farmer Registry portal upfr.agristack.gov.in par enrollment status check karne ka option milta hai. Aadhaar se juda mobile saath rakho, kyunki OTP usi par aata hai. ID na bani ho ya zameen ka record adhoora dikhe to CSC, jan seva kendra ya apne block ke Krishi daftar se madad lo — aur Aadhaar ya OTP sirf official .gov.in portal par hi dalo.',
  },
];

export default function UpMukhyamantriKisanKalyanYojana2026({ article }: { article: ArticleMeta }) {
  return (
    <>
      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">UP Kisan Kalyan Yojana</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Uttar Pradesh • Budget Update</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            UP Mukhyamantri Kisan Kalyan Yojana: ₹12,500 Crore Ka Provision, ₹5,000 Par Abhi GO Baaki
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>5 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl pt-6">
        <figure className="overflow-hidden rounded-xl border border-[var(--color-border)] shadow-sm">
          <Image
            src={article.ogImage || '/images/articles/bhulekh-land-record-kaise-check-kare/kisan-khet-hero.webp'}
            alt="Khet mein khada kisan — UP Mukhyamantri Kisan Kalyan Yojana ki khabar"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '400px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <figcaption className="px-4 py-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-card)]">
            Budget mein paisa rakha gaya hai, lekin bhugtan ke niyam abhi sarkari order se aane baaki hain.
          </figcaption>
        </figure>
      </div>

      <div className="container-site max-w-3xl py-8">
        <p className="text-[var(--color-text)] text-base leading-relaxed mb-4">
          Pehle ek uljhan door kar dein, kyunki naam sun kar bahut se kisan galat jagah check karne
          lagenge. Madhya Pradesh mein pehle se ek CM Kisan Kalyan Yojana chal rahi hai. Ye khabar uski
          nahi hai. Ye <strong>Uttar Pradesh</strong> ki nayi Mukhyamantri Kisan Kalyan Yojana hai, jiske
          liye 17 December 2026 ko pesh dusre supplementary budget mein{' '}
          <strong>₹12,500 crore</strong> rakhe gaye hain. Itna hissa pakka hai. Iske aage ki baatein —
          kise milega, kitna milega, kab milega — abhi reports aur party post ke star par hain, sarkari
          guidelines ke star par nahi.
        </p>

        <section className="mb-8">
          <SH>Pakka Kya Hai, Aur Kya Sirf Report Hai</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            17 December ko UP Vidhan Sabha mein ₹80,446.96 crore ka dusra supplementary budget pesh hua,
            jise agle din sadan ne pass bhi kar diya. Usmein Krishi Vibhag ke liye kul ₹12,702.43 crore
            ki atirikt vyavastha hai, aur usi mein se ₹12,500 crore Mukhyamantri Kisan Kalyan Yojana ke
            naam par rakhe gaye. Ye aankde <Src href="https://www.cnbctv18.com/economy/ups-second-supplementary-budget-where-will-the-additional-rs80447-crore-go-20056428.htm">CNBC-TV18</Src> aur{' '}
            <Src href="https://ddindia.co.in/2026/12/up-assembly-clears-second-supplementary-budget-demand-of-rs-80447-crore-for-fy27/">DD India</Src> ki
            budget reports mein ek jaise hain, isliye in par bharosa kiya ja sakta hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            ₹5,000 wali baat iske baad aayi. 20 December ko BJP UP ke X post mein kaha gaya ki har paatr
            kisan ko DBT ke zariye ₹5,000 ki sahayata milegi — <Src href="https://ndtv.in/utility-news/uttar-pradesh-yogi-adityanath-government-announces-five-thousand-for-three-crores-farmers-under-mukhyamantri-kisan-kalyan-yojana-u-12489494">NDTV Hindi</Src> aur{' '}
            <Src href="https://hindi.news18.com/news/uttar-pradesh/lucknow-mukhyamantri-kisan-kalyan-yojana-5000-rupees-dbt-transfer-farmers-account-11071471.html">News18 Hindi</Src> ne
            yahi post hawale ke saath chalaya. Lekin dhyaan dein: ye party ka post hai, Krishi Vibhag ka
            shasanadesh (GO) nahi. <Src href="https://www.jagran.com/business/biz-up-kisan-kalyan-yojana-2-10-crore-farmers-get-5000-rupees-full-details-40475462.html">Jagran</Src> saaf
            likhta hai ki paatrata, disha-nirdesh aur bhugtan ki tareekh par abhi koi official adhisoochna
            jaari nahi hui hai.
          </p>
          <div className="overflow-x-auto my-5 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <tbody>
                <tr className="bg-[var(--color-card)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)] w-40">Budget provision</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">₹12,500 crore — 17 Dec supplementary budget, confirm</td>
                </tr>
                <tr className="bg-[var(--color-bg-alt)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Prati kisan rakam</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">₹5,000 DBT — BJP UP post aur reports mein; GO se confirm nahi</td>
                </tr>
                <tr className="bg-[var(--color-card)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Kitne kisan</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Reports mein 2.10 crore se 3 crore tak alag-alag andaze — pakka aankda nahi</td>
                </tr>
                <tr className="bg-[var(--color-bg-alt)]">
                  <td className="p-3 font-bold text-xs text-[var(--color-text)]">Date / portal / form</td>
                  <td className="p-3 text-xs text-[var(--color-text-muted)]">Abhi kuch announce nahi — koi date ya form wala dawa jhooth samjho</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Labharthi ki sankhya par reports isliye bhi alag hain kyunki hisaab andaze se lagaya ja raha
            hai. ₹12,500 crore ko ₹5,000 se baanto to 2.5 crore kisan bante hain — yahi wajah hai ki
            zyada tar khabron mein 2.55 crore ke aas-paas ka aankda ghoom raha hai. Ye ganit hai,
            sarkari suchi nahi.
          </p>
        </section>

        <section className="mb-8">
          <SH>Farmer Registry Se Iska Kya Lena-Dena Hai</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Lagbhag har report is madad ko Farmer Registry yani Farmer ID se jod rahi hai — jinka
            registration ho chuka hai, paisa unhi tak DBT se jayega, aisi baat kahi ja rahi hai. Jagran
            ke mutabiq UP Farmer Registry portal ke aankdon mein 16 December 2026 tak takreeban 2.56 crore
            kisano ne Farmer ID ke liye registration karaya tha, jinmein se 2.53 crore se zyada ki ID ban
            chuki thi. Ye bhi note kar lo ki ye jod abhi report-star par hai; final shart GO mein hi
            likhi aayegi.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Phir bhi, intezaar ke is samay mein ek kaam asal mein faydemand hai: apni Farmer ID ki sthiti
            dekh lena. ID bani hai, zameen ka record sahi juda hai, naam mein gadbad to nahi — ye sab
            pehle se saaf ho to jab bhi niyam aayein, tum peeche nahi rahoge. Aur haan, is hafte UP mein{' '}
            <Link href="/articles/up-pm-kisan-ruki-kist-campaign-december-2026" className="text-green-700 dark:text-green-400 underline font-medium">23–30 December ka ruki-kist campaign</Link>{' '}
            bhi chal raha hai jahan Farmer ID banane ki baat bhi kahi gayi hai — uska fayda uthana is
            yojana se alag, apni jagah kaam ka hai.
          </p>
          <div className="mt-5 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
            <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-1">Official Portal Par Hi Check Karo</p>
            <p className="text-xs text-green-700 dark:text-green-400 mb-3">Farmer ID ke liye UP ka sarkari portal, aur PM-Kisan status/eKYC ke liye pmkisan.gov.in. Aadhaar ya OTP sirf inhi .gov.in websites par dalna hai — is website par kabhi nahi, hum maangte bhi nahi.</p>
            <div className="grid gap-2 sm:grid-cols-3">
              <a href="https://upfr.agristack.gov.in" target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg text-center shadow-md transition-colors">
                UP Farmer Registry →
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

        <IB>
          Seedhi baat ye hai: paisa budget mein rakh diya gaya hai, isliye yojana ke aane ki ummeed asal
          hai. Lekin jab tak Krishi Vibhag ke disha-nirdesh nahi aate, na tareekh pakki hai, na shartein.
          Is beech koi form bharne ya fees dene ki zaroorat nahi hai — aisi koi official hidayat aayi
          hi nahi.
        </IB>

        <WB>
          <strong>Thagi se bacho:</strong> ₹5,000 ki khabar ke saath nakli form, &quot;list mein naam
          judwane&quot; wale message aur OTP maangne wale phone bhi aayenge. DBT wali yojana mein koi
          adhikari phone par OTP ya bank vivaran nahi maangta, aur abhi to apply karne ka koi official
          rasta hi announce nahi hua. Shikayat ke liye PM-Kisan helpline <strong>155261</strong> hai.
        </WB>

        <section className="mb-8 mt-8">
          <SH>PM-Kisan Se Alag, Ye Bhi Samajh Lo</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Kuch khabron mein PM-Kisan ke ₹6,000 aur iske ₹5,000 jod kar saalana ₹11,000 ka hisaab
            dikhaya ja raha hai. Ye jod tabhi sahi hoga jab UP ki shartein ye saaf karein ki dono ka
            fayda ek hi kisan ko milega. Abhi wo shartein aayi nahi hain, isliye is jod ko andaza hi
            samjho. PM-Kisan ki apni sthiti alag hai — 25vi kist ki official date abhi announce nahi
            hui, aur uske liye <Link href="/articles/PmKisanEkycOnline2026" className="text-green-700 dark:text-green-400 underline font-medium">eKYC aur bank seeding</Link> saaf
            rakhna hi asal taiyaari hai. Jaise hi UP sarkar ka GO ya guidelines aayengi, ye article
            usi din unhi ke hisaab se update kar diya jayega.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Aam Sawaal
          </h2>
          <FAQBlock faqs={FAQS_DATA} caption="UP Mukhyamantri Kisan Kalyan Yojana FAQ" />
        </section>

        <section className="my-8 p-5 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl">
          <h2 className="text-base font-black text-[var(--color-text)] mb-3">Sources</h2>
          <ul className="text-xs text-[var(--color-text-muted)] space-y-2 list-disc list-inside">
            <li><Src href="https://www.cnbctv18.com/economy/ups-second-supplementary-budget-where-will-the-additional-rs80447-crore-go-20056428.htm">CNBC-TV18, 17 December 2026</Src> — supplementary budget mein Krishi Vibhag ₹12,702.43 crore, usmein Mukhyamantri Kisan Kalyan Yojana ₹12,500 crore</li>
            <li><Src href="https://ddindia.co.in/2026/12/up-assembly-clears-second-supplementary-budget-demand-of-rs-80447-crore-for-fy27/">DD India, 18 December 2026</Src> — Vidhan Sabha ne supplementary budget pass kiya</li>
            <li><Src href="https://ndtv.in/utility-news/uttar-pradesh-yogi-adityanath-government-announces-five-thousand-for-three-crores-farmers-under-mukhyamantri-kisan-kalyan-yojana-u-12489494">NDTV Hindi, 20 December 2026</Src> — BJP UP post ke hawale se ₹5,000 DBT ki baat</li>
            <li><Src href="https://www.jagran.com/business/biz-up-kisan-kalyan-yojana-2-10-crore-farmers-get-5000-rupees-full-details-40475462.html">Jagran, 20 December 2026</Src> — official disha-nirdesh abhi jaari nahi; Farmer Registry ke 16 Dec tak ke aankde</li>
            <li><Src href="https://upfr.agristack.gov.in">upfr.agristack.gov.in</Src> — UP Farmer Registry ka official portal</li>
          </ul>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mt-3">
            Last verified: {fmtDate(MODIFIED)}. KisanStatus ek independent information website hai, koi
            sarkari vibhag nahi. Yojana ki final shartein UP sarkar ke shasanadesh se hi pakki hongi.
          </p>
        </section>

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="UpMukhyamantriKisanKalyanYojana2026" />
        <BottomNav extraLinks={[
          { href: '/articles/up-pm-kisan-ruki-kist-campaign-december-2026', l: 'UP Campaign' },
          { href: '/articles/AgriStackKyaHai2026', l: 'Farmer ID' },
          { href: '/tools', l: 'Tools' },
        ]} />
        <Disclaimer k="UpMukhyamantriKisanKalyanYojana2026" />
      </div>
    </>
  );
}
