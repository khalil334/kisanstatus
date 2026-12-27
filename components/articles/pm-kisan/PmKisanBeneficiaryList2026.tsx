'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  SI, StepList, IB, WB, SH, GovLink, RelatedArticles,
  AuthorBox, BottomNav, Disclaimer, CalcBanner, FAQBlock, fmtDate
} from '@/components/ArticleShared';
import { lazy, Suspense } from 'react';

const CountdownModal = lazy(() => import('@/components/CountdownModal'));
import type { ArticleMeta } from '@/lib/articles-data';
import { SITE_URL, SITE_NAME, AUTHOR_NAME, AUTHOR_URL } from '@/lib/site-config';

const PUBLISHED = '2026-06-20T10:08:48+05:30';
const MODIFIED = '2026-12-27T12:09:00+05:30';

const RELATED = [
  { slug: 'PmKisanVillageWiseListPdfDownload', title: 'Village Wise List PDF' },
  { slug: 'PmKisanRejectedStatusReApplyGuide', title: 'Rejected Status. Dobara Apply' },
  { slug: 'PmKisanLandSeedingForm', title: 'Land Seeding Form' },
];

const FAQS_DATA = [
  {
    q: 'Mobile number se PM Kisan beneficiary list mein naam kaise check karein?',
    a: 'Mobile number se seedha status nahi khulta. Pehle pmkisan.gov.in par Know Your Registration Number se apna registration number nikalo, phir Know Your Status mein woh number aur registered mobile par aaya OTP daalo. Gaon ki list dekhni ho to woh bina OTP ke State-District-Block-Village chun kar khul jaati hai.',
  },
  {
    q: 'Registration ke baad list mein naam kitne din mein aata hai?',
    a: 'Koi fixed din sarkar ne nahi diye hain. State verification aur land record milaan jitna jaldi hoga, naam utna jaldi list mein aayega. Der ho rahi ho to block krishi office mein apna registration number dekar wajah poochho — wahi asal jawab milega.',
  },
  {
    q: 'Beneficiary list mein caste ka mention hota hai kya?',
    a: 'Gaon wali list mein naam aur status jaisi buniyadi jaankari dikhti hai, bank ki private details nahi. Apni eKYC, seeding aur kist history dekhni ho to woh Know Your Status mein milegi, list mein nahi.',
  },
  {
    q: 'Beneficiary list mein naam nahi mila, pehle eKYC dekhun ya land seeding?',
    a: 'Pehle eKYC check karo, phir land seeding verify karo. Dono complete hain toh 155261 helpline par call karo ya Block Agriculture Office mein complaint darj karo.',
  },
  {
    q: 'Pichli kiston ki list bhi dikhegi?',
    a: 'Portal ke dashboard par jo list us samay dikh rahi hai, wahi bharosemand hai. Purane saal ki list ka option har samay mile, iski guarantee nahi — apni purani kiston ka record Know Your Status ki history mein dekho.',
  },
];

const STATES_LIST = [
  ['', 'Uttar Pradesh', 'uttar-pradesh'],
  ['', 'Bihar', 'bihar'],
  ['', 'Madhya Pradesh', 'madhya-pradesh'],
  ['', 'Rajasthan', 'rajasthan'],
  ['', 'Maharashtra', 'maharashtra'],
  ['', 'West Bengal', 'west-bengal'],
  ['', 'Karnataka', 'karnataka'],
  ['', 'Odisha', 'odisha'],
  ['', 'Tamil Nadu', 'tamil-nadu'],
  ['', 'Punjab', 'punjab'],
  ['', 'Haryana', 'haryana'],
  ['', 'Andhra Pradesh', 'andhra-pradesh'],
  ['', 'Kerala', 'kerala'],
  ['', 'Telangana', 'telangana'],
  ['', 'Gujarat', 'gujarat'],
  ['', 'Assam', 'assam'],
  ['', 'Jharkhand', 'jharkhand'],
  ['', 'Uttarakhand', 'uttarakhand'],
  ['', 'Chhattisgarh', 'chhattisgarh'],
  ['', 'Himachal Pradesh', 'himachal-pradesh'],
  ['', 'Jammu & Kashmir', 'jammu-and-kashmir'],
  ['', 'Goa', 'goa'],
  ['', 'Sikkim', 'sikkim'],
  ['', 'Tripura', 'tripura'],
  ['', 'Meghalaya', 'meghalaya'],
  ['', 'Manipur', 'manipur'],
  ['', 'Nagaland', 'nagaland'],
  ['', 'Arunachal Pradesh', 'arunachal-pradesh'],
  ['', 'Mizoram', 'mizoram'],
  ['', 'Delhi', 'delhi'],
  ['', 'Puducherry', 'puducherry'],
  ['', 'Andaman & Nicobar', 'andaman-nicobar'],
  ['', 'Ladakh', 'ladakh'],
  ['', 'Lakshadweep', 'lakshadweep'],
  ['', 'Chandigarh', 'chandigarh'],
  ['', 'Dadra & Nagar Haveli', 'dadra-nagar-haveli'],
  ['', 'Daman & Diu', 'daman-diu'],
] as const;

export default function PmKisanBeneficiaryList2026({ article }: { article: ArticleMeta }) {
  const [modal, setModal] = useState<{
    title: string;
    message: string;
    url: string;
  } | null>(null);

  const handleDownloadPDF = () => {
    setModal({
      title: 'Please Wait',
      message: 'Official portal par gaon ki list khulegi. PDF chahiye to wahan browser ke Print se Save as PDF karna hoga.',
      url: 'https://pmkisan.gov.in/BeneficiaryList.aspx',
    });
  };

  const handleStateClick = (stateName: string) => {
    setModal({
      title: 'Please Wait',
      message: `${stateName} ki list ke liye official portal khul raha hai, wahan district, block aur gaon chunna hoga.`,
      url: 'https://pmkisan.gov.in/BeneficiaryList.aspx',
    });
  };

  return (
    <>

      {modal && (
        <Suspense fallback={null}><CountdownModal
          title={modal.title}
          message={modal.message}
          redirectUrl={modal.url}
          onClose={() => setModal(null)}
          countdownNote="seconds baad official portal par redirect hoga..."
          infoNote="Kripya dhairya rakhein. Aapko seedha official PM Kisan portal par le jaaya ja raha hai."
          readyContent={
            <>
              <div className="bg-green-50 dark:bg-green-900/30 border-2 border-green-500 rounded-lg p-4">
                <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-2">
                   Official Portal Ready Hai!
                </p>
                <a
                  href={modal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-base font-bold rounded-lg transition-colors animate-pulse"
                >
                   Official Portal Par List Kholein
                </a>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Upar diye gaye button par click karke official government portal kholein. Wahan State/District/Village select karke list download karein.
              </p>
            </>
          }
        /></Suspense>
      )}

      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-bold">Beneficiary List</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Complete Beneficiary Guide</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            PM Kisan Beneficiary List 2026: Naam Check Karo, Village Wise List Dekho, PDF Download
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>Updated: {fmtDate(MODIFIED)}</span>
            <span>15 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl py-8">

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src={article.ogImage || '/images/pm-kisan-beneficiary-status-kisanstatus.webp'}
            alt="PM Kisan beneficiary list 2026, individual status check aur village wise list"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '420px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            PM Kisan Beneficiary List 2026. Apna Naam Check Karo + Village Wise List
          </p>
        </div>

        <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center justify-center gap-2 p-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <div className="text-left">
              <p className="text-sm">Is Page Ko PDF Mein Save Karo</p>
              <p className="text-xs opacity-90">Print → Save as PDF</p>
            </div>
          </button>
          <button
            onClick={() => setModal({
              title: 'Please Wait',
              message: 'Official PM Kisan portal se list download karne ke liye thoda intezaar karein...',
              url: 'https://pmkisan.gov.in/BeneficiaryList.aspx',
            })}
            className="flex items-center justify-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <div className="text-left">
              <p className="text-sm">Official Portal Par Gaon Ki List</p>
              <p className="text-xs opacity-90">pmkisan.gov.in par khulegi</p>
            </div>
          </button>
        </div>

        <div className="my-6 p-5 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 border-l-[6px] rounded-xl">
          <h2 className="text-base font-black text-green-800 dark:text-green-300 mb-3">2 Minute Mein Apna Naam Check Karo</h2>
          <StepList>
            <SI n={1}>Mobile ya computer par <strong>pmkisan.gov.in</strong> kholo</SI>
            <SI n={2}><strong>Farmers Corner</strong> menu tap karo</SI>
            <SI n={3}><strong>Know Your Status</strong> kholo</SI>
            <SI n={4}>Apna <strong>registration number</strong> daalo — yaad na ho to wahi page par Know Your Registration Number se nikalo</SI>
            <SI n={5}>Registered mobile par aaya <strong>OTP</strong> bharo, apna status aur kist history dikh jaayegi</SI>
          </StepList>
          <IB>
            Naam list mein hona ek baat hai, paisa aana doosri. eKYC, land seeding ya bank seeding mein se kuch bhi &quot;No&quot; dikhe to kist rukegi — pehle wahi theek karo.
          </IB>
        </div>

        <div className="my-6 p-5 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-xl">
          <p className="text-sm leading-relaxed mb-2">
            <strong>December 2026 mein list kholne se pehle ye farak samajh lo, aadhi uljhan wahi khatam ho
            jaayegi.</strong> Gaon wali beneficiary list sirf ye batati hai ki aapka naam scheme ke record mein
            hai ya nahi — usmein kist aayi ya nahi, ye nahi dikhta. Paisa wala jawab Know Your Status mein hai:
            24vi kist 30 October 2026 ko jaari ho chuki hai, to eligible kisan ke status mein uski ₹2,000 wali
            entry dikhni chahiye. 25vi kist December 2026–March 2027 ki avadhi ki hai aur 27 December tak uski
            official tareekh ghoshit nahi hui thi.
          </p>
          <p className="text-sm leading-relaxed">
            Naam list mein hai lekin 24vi ki entry nahi dikh rahi? To list baar-baar kholne se kuch nahi hoga.
            Status page par eKYC, land seeding aur Aadhaar-bank seeding — teeno field dekho. Ek bhi
            &quot;No&quot; hai to pehle wahi sudhaaro, kyunki tareekh aane par bhi paisa wahi atkega. Kaam sirf{' '}
            <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-bold">pmkisan.gov.in</a>{' '}
            par karo; koi site list dikhane ke badle Aadhaar, OTP ya fees maange to woh official nahi hai.
          </p>
        </div>

        <section className="mb-8">
          <SH>PM Kisan Beneficiary List Kya Hoti Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Sirf wahi kisan is list mein aate hain jinka verification pura ho gaya hai. Government har kist release karne se pehle isko update karti hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Registration ke baad state verification, land record ka milaan aur eKYC — ye sab saaf hone par hi naam pakka hota hai. Isme kitne din lagenge, ye state aur record par nirbhar hai; koi ek number sab par lagu nahi hota.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-center">
              <p className="font-black text-sm text-green-800 dark:text-green-300">Active</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Naam hai, kist aayegi</p>
            </div>
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-center">
              <p className="font-black text-sm text-red-800 dark:text-red-300">Rejected</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Problem hai. Fix karo</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-center">
              <p className="font-black text-sm text-amber-800 dark:text-amber-300">Pending</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Verification chal rahi hai</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SH>Village Wise List Kaise Dekhen? (Poore Gaon Ki List)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Apne poore gaon ki list dekhni hai? Portal par yeh feature available hai, transparency ke liye government ne diya hai.
          </p>
          <StepList>
            <SI n={1}><strong>pmkisan.gov.in</strong> → upar menu mein <strong>Dashboard</strong> click karo</SI>
            <SI n={2}>Left side mein <strong>State</strong> select karo</SI>
            <SI n={3}><strong>District</strong> → phir <strong>Sub-District/Block</strong></SI>
            <SI n={4}><strong>Village</strong> select karo, apna gaon dhundho</SI>
            <SI n={5}>Poori list screen par aa jayegi, <strong>Ctrl+F</strong> se naam search karo</SI>
            <SI n={6}>PDF save: Browser Print → <strong>Save as PDF</strong></SI>
          </StepList>
          <WB>
            <strong>PDF Download Kaise Karein:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
              <li><strong>PC/Laptop:</strong> List kholne ke baad <strong>Ctrl+P</strong> dabao → "Save as PDF" select karo → Save button</li>
              <li><strong>Mobile:</strong> Share button → Print → "Save as PDF" → Download</li>
              <li>Portal khud PDF file nahi deta — list screen par khulti hai, PDF aapko browser ke Print se banana hota hai.</li>
            </ul>
          </WB>
          <IB>
            <strong>Kaam Aane Wali Trick:</strong> Kisi bhi state/district/block/village ki list publicly accessible hai. Padosi gaon ki list bhi dekh sakte ho, comparison ke liye achha hai.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Naam Nahi Hai. 7 Common Reasons + Fix</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Rejected dikh raha hai to andaza mat lagao. Status mein jo wajah likhi hai, usi se shuru karo — aam wajahen ye hain:
          </p>
          <div className="space-y-3">
            {[
              { n: 1, reason: 'eKYC Complete Nahi Hui', desc: 'Sabse aam wajah. eKYC pending ho to naam hote hue bhi kist ruk jaati hai.', fix: 'pmkisan.gov.in → eKYC → Aadhaar → OTP verify. Free hai, 5 minute ka kaam.' },
              { n: 2, reason: 'Land Seeding Nahi Hui', desc: '"Land Seeding No" dikhta hai. Zameen portal se link nahi hui.', fix: 'Patwari se Khasra-Khatauni update karwao → BAO ko application do.' },
              { n: 3, reason: 'Naam Mismatch', desc: 'Aadhaar mein naam alag, bank mein alag. System reject kar deta hai.', fix: 'Farmers Corner → Name Correction → Aadhaar jaisa naam daalo.' },
              { n: 4, reason: 'NPCI Seeding Missing', desc: 'Bank account mein Aadhaar link nahi hai. NPCI seeding missing.', fix: 'Bank branch jao → Aadhaar seeding form bharo → 3-7 din mein fix ho jayega.' },
              { n: 5, reason: 'Duplicate Registration', desc: 'Same Aadhaar se do baar registration ho gaya.', fix: 'Helpline 155261 par call karo → duplicate entry remove karwao.' },
              { n: 6, reason: 'Eligible Nahi Ho', desc: 'Government employee, income tax filer, MP/MLA, eligible nahi hote.', fix: 'Eligibility dobara check karo. Galat reject hua hai toh Agriculture office mein appeal karo.' },
              { n: 7, reason: 'State Verification Pending', desc: 'Registration hua lekin state ne abhi verify nahi kiya.', fix: 'Fixed samay koi nahi hai. Block Agriculture Officer ke paas registration number lekar jao aur wajah likhit mein poochho.' },
            ].map(({ n, reason, desc, fix }) => (
              <div key={n} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-3 mb-2">
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">{n}</span>
                  <p className="font-black text-[var(--color-text)] text-sm">{reason}</p>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mb-2 pl-9">{desc}</p>
                <div className="pl-9 flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 font-bold text-xs shrink-0">FIX:</span>
                  <p className="text-xs text-green-800 dark:text-green-300 font-medium">{fix}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <SH>Har Status Ka Matlab</SH>
          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Matlab</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Active', 'List mein hai — kist aayegi', 'Wait karo'],
                  ['Rejected', 'Application fail, reason check karo', 'Fix karo'],
                  ['Under Verification', 'State review chal rahi hai', 'Block office se follow-up karo'],
                  ['Payment Failed', 'Approved hai, payment nahi pahunchi', 'Bank/NPCI fix karo'],
                  ['Pending', 'Registration hua, verification baaki', 'Wait karo'],
                  ['Deactivated', 'Pehle active tha, issue aaya', 'Block office contact karo'],
                ].map(([status, meaning, action], i) => (
                  <tr key={status} className={i % 2 === 0 ? 'bg-[var(--color-card)]' : 'bg-[var(--color-bg-alt)]'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">{status}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{meaning}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-green-700 dark:text-green-400 font-medium">{action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-8">
          <SH>Naam List Mein Hai Par Paisa Nahi Aaya. Asli Sawaal Yahi Hai</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            List mein naam dekh lena aadha kaam hai. Har kist ke baad sabse zyada yahi sawaal aata hai. &quot;bhai naam to list mein hai, phir paisa kahan gaya?&quot; Ye normal hai, aur iski wajah list mein nahi hoti. List sirf itna batati hai ki aap scheme mein registered aur active ho. Paisa uske aage char cheezon par rukta hai: eKYC, bank ki Aadhaar-NPCI linking, land record, aur FTO.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Portal par apna status kholo aur wahan jo message likha hai wahi asli jawab hai. Neeche wo teen message hain jo is case mein sabse zyada dikhte hain:
          </p>

          <StepList>
            <SI n={1}><strong>&quot;FTO is Generated&quot; dikh raha hai:</strong> aapka payment approve ho chuka hai, bank tak order chala gaya hai. Yahan par kuch karne ki zaroorat nahi. 3-7 din mein credit ho jata hai. Iska poora matlab <Link href="/articles/pm-kisan-fto-generated-ka-matlab-kya-hai" className="text-[var(--color-primary)] underline">FTO guide</Link> mein hai.</SI>
            <SI n={2}><strong>&quot;Payment Failed&quot; ya &quot;Rft Signed but Payment Failed&quot;:</strong> paisa nikla tha par bank ne wapas kar diya. Aksar account band ho gaya ho, IFSC badal gaya ho (bank merger ke baad ye bohot hua hai), ya NPCI mapping purane account par ho. Fix karne ka poora tarika <Link href="/articles/PmKisanPaymentFailedFix2026" className="text-[var(--color-primary)] underline">payment failed guide</Link> mein step-wise hai.</SI>
            <SI n={3}><strong>&quot;Payment Stopped by State&quot;:</strong> ye bank ka issue nahi, state ke verification ka hai. Zyadatar land record ya duplicate entry ka matter hota hai. Iske liye seedha block krishi office jana padta hai, phone par ye theek nahi hota. <Link href="/articles/PmKisanLandSeedingForm" className="text-[var(--color-primary)] underline">Land seeding form</Link> wala page saath rakho, wahan form aur process dono hai.</SI>
          </StepList>

          <IB>
            <strong>Ek line ka rule:</strong> naam list mein hai matlab aap eligible ho, paisa rukne ki wajah hamesha status message mein likhi hoti hai. Pehle message padho, phir usi ka fix karo. Randomly eKYC dobara karne se kuch nahi hota.
          </IB>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-4 mb-3">
            Ek cheez jo log miss karte hain: <strong>ruki hui kist maaf nahi hoti</strong>. Wajah theek karne ke baad pending amount arrears ke roop mein baad mein ek saath aa jati hai, agar aap us period mein eligible the. Isliye &quot;ab to nikal gayi, chhodo&quot; sochkar baithna nuksan hai. Fix karo, paisa aata hai.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Aur agar status ekdum &quot;Active&quot; dikh raha hai, koi failure message nahi hai, phir bhi paisa nahi aaya, to release ki date dekho. Ho sakta hai us kist ka transfer aapke state mein abhi chal raha ho; sabhi ka paisa ek hi din mein credit nahi hota, batch-wise hota hai. Do-teen din ruk kar dekho, phir 155261 par call karo, call se pehle registration number aur portal ka exact message note kar lena, warna baat aage nahi badhti.
          </p>
        </section>

        <section className="mb-8">
          <SH>Gaon Ki Poori List PDF Mein. Kab Kaam Aati Hai</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Apna naam check karna ek baat hai, aur poore gaon ki list nikalna doosri. Gaon ki list tab kaam aati hai jab shak ho ki kisi ka naam galat entry se juda hai, ya jab panchayat/CSC par ek saath kai logon ka status batana ho. Dashboard se list screen par khulti hai, aur usi ko PDF mein save karke rakh lena behtar hai. Baad mein compare karne ke liye.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Do practical baatein. Ek, list mein naam wahi spelling mein dikhega jo Aadhaar/registration ke time bhara gaya tha, isliye Ctrl+F karte waqt poora naam mat likho, sirf 4-5 akshar likho warna match nahi hoga. Do, list bade gaon mein kai page ki hoti hai, PDF save karte waqt browser &quot;all pages&quot; select karna zaroori hai.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Step-by-step screenshots ke saath poora tarika alag page par hai: <Link href="/articles/PmKisanVillageWiseListPdfDownload" className="text-[var(--color-primary)] underline font-medium">village wise list PDF download guide</Link>. Naam list mein nahi mila to <Link href="/articles/PmKisanRejectedStatusReApplyGuide" className="text-[var(--color-primary)] underline">rejected status wala page</Link> dekho, wahan reason ke hisaab se fix likha hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Beneficiary List vs Know Your Status. Dono Ka Farak Samjho</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Portal par do alag cheezein hain aur log inhe mila dete hain. <strong>Beneficiary List</strong> gaon ke
            hisaab se banti hai — usme sirf naam, registration number aur status dikhta hai. <strong>Know Your
            Status</strong> aapka apna personal page hai. Usme eKYC ka status, land seeding, Aadhaar bank seeding,
            aur ab tak aayi har kist ki entry alag-alag dikhti hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Kaam ka rule ye hai: naam dhoondhna hai to list kholo, problem dhoondhni hai to Know Your Status kholo.
            Kist ruki hai aur wajah nahi samajh aa rahi, to list mein sau baar naam dekhne se kuch nahi milega —
            Know Your Status ke teen indicator (eKYC / land seeding / bank seeding) dekho, jo bhi “No” dikhe wahi
            aapka kaam hai. Know Your Status ke liye registration number chahiye, nahi pata to usi page par
            “Know Your Registration Number” se mobile/Aadhaar se nikal jata hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Naam Pehle Tha, Ab Kat Gaya. Deactivate Kyun Hota Hai</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ye case alag hai aur iska ilaaj bhi alag. Naya aavedan reject hona ek baat hai; chalta hua naam list se
            hat jaana doosri. Naam deactivate hone ki teen badi wajah dekhi jaati hain. Pehli, eKYC ya bank seeding
            lambi time se pending thi aur state ne safai abhiyan mein naam rok diya. Doosri, land record ke naye
            verification (AgriStack se milaan) mein zameen ka record match nahi hua. Teesri, income tax ya sarkari
            naukri wala flag lag gaya, iske baad recovery notice bhi aa sakta hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Pehli wajah aapke haath mein hai. EKYC aur seeding poori karo, agli release mein naam wapas aa jata
            hai. Doosri ke liye patwari/tehsil se record ka milaan karwana padega. Teesri galat lagi hai (aap tax
            payer nahi ho, naam ka koi aur hai) to block krishi office mein documents ke saath appeal karo, phone
            se ye kaam nahi hota, likhit mein do aur receiving lo.
          </p>
        </section>

        <section className="mb-8">
          <SH>Smartphone Nahi Hai? Teen Aur Raaste</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ghar mein internet nahi chalti to bhi naam check ho sakta hai. Pehla raasta, nazdeeki <strong>CSC
            centre</strong>: operator Aadhaar number se status nikal dega, chhoti si fee lagti hai. Doosra —{' '}
            <strong>helpline 155261</strong>: registration number ya Aadhaar batao, wahi se status bata dete hain
            (line busy mile to subah 10 baje se pehle try karo). Teesra, gaon ke <strong>patwari ya krishi
            sahayak</strong> ke paas bhi block-level list hoti hai, kist release ke time unse poochna sabse aasaan
            hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Jis se bhi check karwao, ek cheez khud sambhal ke rakho, apna <strong>registration number</strong>.
            Ye number ek baar mil gaya to aage har kaam (status, complaint, correction) usi se chalta hai, aur
            kisi par nirbhar nahi rehna padta. Ek kagaz par number likh kar Aadhaar ke saath rakh lo, aur ghar ke
            kisi padhe-likhe sadasya ke phone mein bhi note karwa do, kist ke time yahi chhoti si taiyari sabse
            zyada kaam aati hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>State Wise List. Apna State Chunein (37 States & UTs)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Apna state chuno, official portal khulega. Wahan district, block aur gaon chunne par us gaon ki list screen par aa jayegi:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {STATES_LIST.map(([icon, name, slug]) => (
              <button
                key={slug}
                onClick={() => handleStateClick(name)}
                className="flex items-center gap-2 p-3 bg-[var(--color-card)] border border-green-200 dark:border-green-800 rounded-xl text-green-800 dark:text-green-300 text-xs font-semibold hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                {icon ? <span aria-hidden="true">{icon}</span> : null}{name}
              </button>
            ))}
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-700 rounded-lg">
            <p className="text-xs text-blue-800 dark:text-blue-300">
              <strong>Dhyaan do:</strong> ye list sirf official portal pmkisan.gov.in par khulti hai, is site par koi list nahi banti aur yahan koi Aadhaar ya OTP nahi manga jaata. PDF chahiye to list khulne ke baad browser se Print → Save as PDF karo.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <SH>24vi Kist Aa Chuki Hai</SH>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
              <p className="text-sm font-black text-green-800 dark:text-green-300 mb-1">23vi Kist. Released</p>
              <p className="text-xs text-green-700 dark:text-green-400">9.44 Crore+ ko ₹2,000 mil chuke hain.</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-400 dark:border-amber-700 rounded-xl">
              <p className="text-sm font-black text-amber-800 dark:text-amber-300 mb-1">24vi Kist. Released</p>
              <p className="text-xs text-amber-700 dark:text-amber-400">30 October 2026 ko release hui — 9.34 crore+ parivaaron ko ₹2,000 mile. Apna naam list mein check karo.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { title: 'Complete Guide', desc: 'Sab problems ka ek jagah hal', href: '/articles/PmKisanMasterGuide2026', cta: 'Master Guide →' },
              { title: 'FTO Status', desc: 'Paisa kab aayega samjho', href: '/articles/pm-kisan-fto-generated-ka-matlab-kya-hai', cta: 'FTO Guide →' },
              { title: '24vi Kist Status', desc: 'Released — status aur poori jankari', href: '/articles/PmKisan24viKist2026', cta: '24vi Guide →' },
              { title: 'eKYC Complete Karo', desc: 'Bina eKYC kist nahi milegi', href: '/articles/PmKisanEkycOnline2026', cta: 'eKYC Guide →' },
            ].map(({ title, desc, href, cta }) => (
              <Link
                key={href}
                href={href}
                className="flex gap-3 p-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl hover:border-green-300 dark:hover:border-green-700 hover:shadow-sm transition-all no-underline group focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                <div>
                  <p className="font-black text-[var(--color-text)] text-sm group-hover:text-[var(--color-primary)] transition-colors">{title}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{desc}</p>
                  <p className="text-xs text-green-700 dark:text-green-400 font-bold mt-1.5">{cta}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            List Se Jude Sawal Aur Unke Jawab
          </h2>
          <FAQBlock faqs={FAQS_DATA} variant="inline" caption="PM Kisan Beneficiary List FAQ 2026 — Verified Answers" />
        </section>

        <GovLink
          href="https://pmkisan.gov.in/BeneficiaryStatus.aspx"
          label="PM Kisan Beneficiary Status. Official Portal"
          guide="Abhi Naam Check Karo"
          guideHref="/articles/PmKisanMasterGuide2026"
          portalName="pmkisan.gov.in"
        />

        <CalcBanner
          title="Apni Kist Track Karo"
          desc="Kitni kist aayi, kitni pending, complete history jaano"
          primaryCta={{ href: '/calculator/installment-tracker', label: 'Tracker Kholo →' }}
          secondaryCta={{ href: '/calculator/pm-kisan-benefit', label: 'Benefit Calculator' }}
        />

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="PmKisanBeneficiaryList2026" />
        <BottomNav extraLinks={[
          { href: '/articles/PmKisanMasterGuide2026', l: 'Master Guide' },
          { href: '/articles/PmKisan24viKist2026', l: '24vi Kist' },
          { href: '/articles/hi/pm-kisan-25vi-kist', l: '25vi Kist Guide' },
          { href: '/articles/PmKisanEkycOnline2026', l: 'eKYC' },
        ]} />
        <Disclaimer k="PmKisanBeneficiaryList2026" />
      </div>
    </>
  );
}
