import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IB, WB, SH, RelatedArticles, AuthorBox, BottomNav, Disclaimer, FAQBlock, fmtDate } from '@/components/ArticleShared';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME, OFFICIAL_PORTALS } from '@/lib/site-config';

const PUBLISHED = '2026-12-14T13:45:00+05:30';
const MODIFIED = '2026-12-31T13:23:00+05:30';

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="text-green-700 dark:text-green-400 underline underline-offset-2 decoration-dotted"
    >
      {children}
    </a>
  );
}

const RELATED = [
  { slug: 'PmKisanEkycOnline2026', title: 'PM Kisan eKYC Guide' },
  { slug: 'PmKisanBeneficiaryList2026', title: 'Beneficiary List Me Naam Dekho' },
  { slug: 'PmKisanLandSeedingForm', title: 'Land Seeding Pending Fix' },
];

const FAQS_DATA = [
  {
    q: 'UP mein ruki PM-Kisan kist ka special campaign kab chalega?',
    a: 'Jagran ki 18-19 December 2026 ki report ke mutabiq Pramukh Sachiv Krishi Dr. MKS Sundaram ne 23 se 30 December 2026 tak sabhi block aur nyaya panchayaton mein special camp lagane ke nirdesh diye hain. Shuruaat Kisan Diwas, yani Chaudhary Charan Singh ji ki jayanti wale din se hogi. Dhyaan dein, pehle ki reports mein 23 se 31 December kaha gaya tha — taaza nirdeshon mein aakhri tareekh 30 December hai.',
  },
  {
    q: 'Campaign mein kahan jana hoga, camp kis jagah lagega?',
    a: 'Taaza reports ke mutabiq camp block aur nyaya panchayat star par lagenge, jahan Krishi, Rajasv aur gram panchayat ke adhikari-karmchari rahenge, aur inhi campon mein Farmer ID bhi banayi jayegi. Lekin apne gaon ke liye sahi jagah aur samay sthaniya star par hi tay hoga, isliye jaane se pehle apni gram panchayat ya block Krishi daftar se confirm kar lena.',
  },
  {
    q: 'Kya campaign mein jaane se ruki kist turant mil jayegi?',
    a: 'Aisi koi guarantee nahi hai. Campaign ka kaam lambit prakaranon ki kami door karna hai — jaise adhoora eKYC, bank/Aadhaar seeding ki gadbad ya zameen record ka satyapan. Kami door hone ke baad paisa agli bhugtan prakriya mein aata hai, usi din account mein aana zaroori nahi.',
  },
  {
    q: 'Meri kist kyun ruki hai, ye pehle kaise pata karun?',
    a: 'pmkisan.gov.in par Know Your Status mein registration number aur OTP se apna status dekho. Wahan eKYC, Aadhaar seeding aur land seeding — teeno ki sthiti dikhti hai. Jo cheez pending ya no dikhe, wahi tumhari asal rukawat hai, aur campaign mein usi ke kagaz le kar jana kaam aayega.',
  },
  {
    q: 'Kya ye campaign sirf Uttar Pradesh ke kisano ke liye hai?',
    a: 'Haan, ye khabar UP ke Krishi Vibhag ki hai, isliye fayda UP ke paatr kisano ko hi milega. Dusre rajya ke kisan apne rajya ke Krishi Vibhag ya jila daftar se sampark karein, aur apna status pmkisan.gov.in par check karte rahein.',
  },
];

export default function UpPmKisanRukiKistCampaign2026({ article }: { article: ArticleMeta }) {
  return (
    <>
      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">UP Ruki Kist Campaign</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Uttar Pradesh • December 2026</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            UP Mein PM-Kisan Ki Ruki Kist Ke Liye 23–30 December Special Campaign
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>6 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl pt-6">
        <figure className="overflow-hidden rounded-xl border border-[var(--color-border)] shadow-sm">
          <Image
            src={article.ogImage || '/images/pm-kisan-beneficiary-status-kisanstatus.webp'}
            alt="UP kisan mobile par PM-Kisan ruki kist ka status check karta hua"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '400px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <figcaption className="px-4 py-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-card)]">
            Camp jaane se pehle apna status official portal par dekh lena sabse pehla kaam hai.
          </figcaption>
        </figure>
      </div>

      <div className="container-site max-w-3xl py-8">
        <p className="text-[var(--color-text)] text-base leading-relaxed mb-4">
          <strong>31 December 2026 ki sthiti: 23 se 30 December wala special campaign khatam ho
          chuka hai.</strong> Block aur nyaya panchayat campon mein lambit mamlo ka nistaran aur Farmer
          ID ka kaam hua, lekin jis kisan ka mamla ab bhi atka hai, uske liye rasta band nahi hua —
          bas jagah badal gayi hai. Camp mein gaye thay to mili raseed ya reference number sambhal kar
          rakho aur kuch din baad status dobara dekho; camp mein nahi ja paye to neeche wala teen-check
          karke seedha usi daftar jao jahan tumhari rukawat atki hai: eKYC ke liye CSC, bank seeding ke
          liye apni branch, aur zameen record ke liye tehsil / rajya krishi adhikari. 25vi kist ki
          official tareekh abhi announce nahi hui, isliye yehi sahi waqt hai kami door karne ka.
        </p>
        <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
          Campaign ki pehli khabar Krishi Mantri Surya Pratap Shahi ki review meeting se aayi thi, jismein
          tareekh 23 se 31 December batayi gayi thi. Ab <Src href="https://www.jagran.com/uttar-pradesh/lucknow-city-pm-kisan-data-correction-campaign-in-up-get-farmer-id-40473575.html">Jagran, 18-19 December 2026</Src> ke
          mutabiq Pramukh Sachiv Krishi Dr. MKS Sundaram ne sabhi block aur nyaya panchayaton mein
          23 se 30 December tak camp lagane ke nirdesh diye hain. Isliye is article ki tareekh aur jagah
          taaza report ke hisaab se badal di gayi hai. Apne gaon ke camp ki sahi jagah aur samay phir bhi
          sthaniya gram panchayat ya block daftar se confirm karke hi jayen.
        </p>

        <div className="overflow-x-auto my-6 rounded-xl border border-[var(--color-border)] shadow-sm">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="bg-[var(--color-card)]">
                <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)] w-36">Kab</td>
                <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">23–30 December 2026, kul 8 din</td>
              </tr>
              <tr className="bg-[var(--color-bg-alt)]">
                <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Kiske liye</td>
                <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">UP ke wo paatr kisan jinki kist takneeki, dastavezi ya banking kami se ruki hai</td>
              </tr>
              <tr className="bg-[var(--color-card)]">
                <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">Kahan</td>
                <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Block aur nyaya panchayat star ke camp — apni jagah aur samay gram panchayat / block daftar se confirm karo</td>
              </tr>
              <tr className="bg-[var(--color-bg-alt)]">
                <td className="p-3 font-bold text-xs text-[var(--color-text)]">Paisa kab</td>
                <td className="p-3 text-xs text-[var(--color-text-muted)]">Kami door hone ke baad agli bhugtan prakriya mein; usi din milne ki guarantee nahi</td>
              </tr>
            </tbody>
          </table>
        </div>

        <section className="mb-8">
          <SH>Kaun Se Mamle Campaign Mein Dekhe Jayenge?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ghaziabad se <Src href="https://www.jagran.com/uttar-pradesh/ghaziabad-pm-kisan-installments-ghaziabad-campaign-to-resolve-issues-40466842.html">Jagran ki jila report</Src> ke
            mutabiq wahan Up Krishi Nideshak ne adhikariyon ko roz ke kaam ki sameeksha aur lambit mamlo ka
            samay-baddh nistaran sunishchit karne ko kaha hai. Us report mein jin mamlo ka khaas zikr hai, wo
            ye hain: purane bhoomi swami ka vivaran, pati-patni ke record, virasat ke alawa kisi aur
            madhyam se hue namantaran, aur satyapan se jude prakaran.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Iske alawa aam taur par kist in teen cheezon par atakti hai — eKYC adhoora, Aadhaar se bank
            khata seeding (NPCI) na hona, aur zameen record ka satyapan pending rehna. Campaign ka fayda
            tabhi milega jab tumhe pehle se pata ho ki tumhara mamla inme se kis par atka hai. Andhere mein
            camp jaane se sirf chakkar lagega.
          </p>
          <IB>
            Saral si baat: jo kisan paatr hai lekin kagazi ya takneeki kami se paisa nahi pa raha, ye
            campaign usi ke liye hai. Jo kisan yojana ke niyamon mein paatr hi nahi hai — jaise aaykar
            data ya sarkari naukri wala parivar — uska mamla campaign se bhi nahi banega.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Campaign Ke Baad Bhi Pehle Ye Teen Check Kar Lo</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Daftar jaane se pehle ghar baithe ye kaam ho sakta hai, taaki chakkar sahi jagah lage. Official
            portal <Src href="https://pmkisan.gov.in">pmkisan.gov.in</Src> par Know Your Status kholo,
            registration number dalo aur mobile par aaye OTP se status dekho. Wahan teen cheezein saaf
            dikhti hain:
          </p>
          <ul className="list-disc list-inside text-sm text-[var(--color-text-muted)] space-y-2 mb-4">
            <li><strong>eKYC</strong> — complete hai ya pending. Pending hai to <Link href="/articles/PmKisanEkycOnline2026" className="text-green-700 dark:text-green-400 underline font-medium">OTP ya CSC biometric se eKYC</Link> pehle hi kar lo, camp ka din bachega.</li>
            <li><strong>Aadhaar seeding / NPCI</strong> — bank khata Aadhaar se juda hai ya nahi. Na ho to apni bank branch mein Aadhaar seeding ka form bharna padega.</li>
            <li><strong>Land seeding</strong> — zameen ka record portal par satyapit hai ya nahi. Pending dikhe to <Link href="/articles/PmKisanLandSeedingForm" className="text-green-700 dark:text-green-400 underline font-medium">land seeding wala rasta</Link> samajh kar khatauni taiyar rakho.</li>
          </ul>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Registration number yaad nahi hai to portal par Know Your Registration No. wala option bhi
            milta hai. Aur haan — Aadhaar number ya OTP sirf pmkisan.gov.in par hi dalna, kisi aur website
            ya kisi vyakti ko kabhi mat dena. Is website par hum tumse ye cheezein maangte hi nahi.
          </p>
          <div className="mt-5 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
            <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-1">Yahan Click Karke Official Portal Par Kaam Karo</p>
            <p className="text-xs text-green-700 dark:text-green-400 mb-3">Teeno button seedha sarkari website pmkisan.gov.in kholenge. Aadhaar, registration number ya OTP sirf wahi dalna hai — is website par kabhi nahi.</p>
            <div className="grid gap-2 sm:grid-cols-3">
              <a href={OFFICIAL_PORTALS.pmkisanStatus} target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg text-center shadow-md transition-colors">
                Status Check Karo →
              </a>
              <a href={OFFICIAL_PORTALS.pmkisanEkyc} target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-white dark:bg-green-900 hover:bg-green-100 text-green-800 dark:text-green-200 text-sm font-bold rounded-lg text-center border border-green-600 transition-colors">
                eKYC Karo →
              </a>
              <a href="https://pmkisan.gov.in/FarmersCorner.aspx" target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-white dark:bg-green-900 hover:bg-green-100 text-green-800 dark:text-green-200 text-sm font-bold rounded-lg text-center border border-green-600 transition-colors">
                Beneficiary List →
              </a>
            </div>
            <p className="text-[11px] text-green-700 dark:text-green-400 mt-3">Naya registration karna hai to <a href={OFFICIAL_PORTALS.pmkisanRegistration} target="_blank" rel="noopener noreferrer" className="underline font-bold">official New Farmer Registration page</a> kholo.</p>
          </div>
        </section>

        <section className="mb-8">
          <SH>Problem Ke Hisaab Se Kagaz Taiyar Rakho</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Camp mein sabse zyada samay kagaz ki kami par barbaad hota hai. Apni rukawat ke hisaab se ye
            file bana lo — ye humari vyavharik salah hai, vibhag ki official list abhi aayi nahi hai:
          </p>
          <ul className="list-disc list-inside text-sm text-[var(--color-text-muted)] space-y-2 mb-4">
            <li><strong>Naam ya record mein gadbad:</strong> Aadhaar card, khatauni ki nakal, aur portal par dikhne wale naam ka screenshot ya print.</li>
            <li><strong>Namantaran / virasat wala mamla:</strong> khatauni, varis ya namantaran se juda dastavej, aur purane bhoomi swami ke vivaran wala kagaz jo tumhare paas ho.</li>
            <li><strong>Bank / seeding ki dikkat:</strong> bank passbook ki pehli page ki copy aur Aadhaar card. Branch se seeding karwayi ho to uski raseed bhi.</li>
            <li><strong>eKYC pending:</strong> Aadhaar se juda mobile number saath rakho, OTP usi par aayega. Mobile juda na ho to CSC par biometric wala rasta pehle se soch lo.</li>
          </ul>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Ek chhoti si aadat aur: jo bhi kagaz jama karo, uski photo apne phone mein le lo aur adhikari
            se prapti ya token number zaroor maango. Baad mein follow-up karte waqt yahi sabse zyada kaam
            aata hai.
          </p>
        </section>

        <WB>
          <strong>Thag se savdhan:</strong> Campaign ki khabar ke saath WhatsApp par nakli form aur
          &quot;kist turant dilane&quot; wale message bhi ghumenge. Sarkari campaign mein koi fees nahi
          lagti aur koi bhi asal adhikari phone par OTP ya bank vivaran nahi maangta. Shikayat ya jaankari
          ke liye PM-Kisan helpline <strong>155261</strong> par baat kar sakte ho.
        </WB>

        <section className="mb-8 mt-8">
          <SH>Abhi Kya Confirm Nahi Hai</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Do baatein abhi bhi khuli hain. Pehli, har gaon ke liye camp ki sahi jagah aur samay
            sthaniya star par tay hoga — reports mein koi jila-wise list nahi di gayi hai. Dusri, kami
            door hone ke baad ruki kist kis bhugtan chakra mein aayegi, iski koi tareekh kisi report
            mein nahi di gayi. Haan, itna zaroor saaf hai ki campon mein Krishi, Rajasv aur gram
            panchayat ke adhikari rahenge, jan seva kendron se data updation bhi hoga, aur jinki
            Farmer ID abhi tak nahi bani, unki ID bhi wahi banayi jayegi.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Isliye hamari salah seedhi hai: 23 December se pehle apne jile ke Krishi Vibhag daftar ya block
            office se jagah aur samay confirm karo, status check karke apni rukawat pehchano, aur kagaz
            taiyar karke jao. Jaise hi official jila-wise jaankari milegi, ye article usi ke hisaab se
            update kar diya jayega. Tab tak <Link href="/articles/PmKisanBeneficiaryList2026" className="text-green-700 dark:text-green-400 underline font-medium">beneficiary list mein apna naam</Link> bhi
            ek baar dekh lena — kai baar mamla wahi se saaf ho jata hai.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Campaign Se Jude Sawaal
          </h2>
          <FAQBlock faqs={FAQS_DATA} caption="UP PM-Kisan Campaign FAQ" />
        </section>

        <section className="my-8 p-5 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl">
          <h2 className="text-base font-black text-[var(--color-text)] mb-3">Sources</h2>
          <ul className="text-xs text-[var(--color-text-muted)] space-y-2 list-disc list-inside">
            <li><Src href="https://www.jagran.com/uttar-pradesh/lucknow-city-pm-kisan-data-correction-campaign-in-up-get-farmer-id-40473575.html">Jagran, Rajya Bureau Lucknow, 18-19 December 2026</Src> — 23–30 December tak block aur nyaya panchayat camp, Farmer ID bhi banegi</li>
            <li><Src href="https://www.amarujala.com/uttar-pradesh/aligarh/camps-for-issues-related-to-pm-kisan-samman-nidhi-2026-12-19">Amar Ujala, 19 December 2026</Src> — Aligarh mandal ke chaar jilon mein vikas khand aur nyaya panchayat star ke camp</li>
            <li><Src href="https://www.abplive.com/agriculture/pm-kisan-samman-nidhi-special-campaign-up-december-2026-3226312">ABP Live, 13 December 2026</Src> — campaign ki pehli khabar, us samay tareekh 23–31 December batayi gayi thi</li>
            <li><Src href="https://www.jagran.com/uttar-pradesh/ghaziabad-pm-kisan-installments-ghaziabad-campaign-to-resolve-issues-40466842.html">Jagran, Ghaziabad jila report (December 2026)</Src> — namantaran, pati-patni record aur satyapan wale mamle</li>
            <li><Src href="https://pmkisan.gov.in">pmkisan.gov.in</Src> — Know Your Status, eKYC aur registration number ka official rasta</li>
          </ul>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mt-3">
            Last verified: {fmtDate(MODIFIED)}. KisanStatus ek independent information website hai, koi
            sarkari vibhag nahi. Campaign ki jagah aur samay apne jile ke Krishi Vibhag se confirm karke
            hi jayen.
          </p>
        </section>

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="UpPmKisanRukiKistCampaign2026" />
        <BottomNav extraLinks={[
          { href: '/articles/PmKisanMasterGuide2026', l: 'Guide' },
          { href: '/articles/PmKisanEkycOnline2026', l: 'eKYC' },
          { href: '/tools', l: 'Tools' },
        ]} />
        <Disclaimer k="UpPmKisanRukiKistCampaign2026" />
      </div>
    </>
  );
}
