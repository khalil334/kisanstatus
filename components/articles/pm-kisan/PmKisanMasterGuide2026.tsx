import Link from 'next/link';
import Image from 'next/image';
import { SI, StepList, IB, WB, DB, SH, RelatedArticles, AuthorBox, BottomNav, Disclaimer, CalcBanner, FAQBlock, fmtDate } from '@/components/ArticleShared';
import OfficialLinkButton from '@/components/OfficialLinkButton';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME } from '@/lib/site-config';

const PUBLISHED = '2026-07-05T02:01:06+05:30';
const MODIFIED = '2026-12-29T13:17:00+05:30';

const RELATED = [
  { slug: 'PmKisan24viKist2026', title: '24vi Kist Status' },
  { slug: 'up-pm-kisan-ruki-kist-campaign-december-2026', title: 'UP Ruki Kist Campaign: 30 Dec Aakhri Din' },
  { slug: 'PmKisanEkycOnline2026', title: 'eKYC Guide' },
  { slug: 'PmKisanPaymentFailedFix2026', title: 'Payment Failed, 7 Fixes' },
  { slug: 'PmKisanBeneficiaryList2026', title: 'Beneficiary List' },
  { slug: 'PmKisanCorrectionForm2026', title: 'Correction Form Guide' },
  { slug: 'PmKisanVoluntarySurrenderGuide', title: 'Voluntary Surrender Guide' },
];

const FAQS_DATA = [
  {
    q: 'eKYC nahi karwai toh kya hoga mere saath?',
    a: 'Payment atak jayegi. 2023 se ye compulsory ho gaya hai. Agar aapne abhi tak nahi ki, toh jaldi karo. pmkisan.gov.in par jao, eKYC section mein, OTP verify karo. Bas 2 minute ka kaam hai. Agar mobile Aadhaar se linked nahi hai, toh CSC center jao - fingerprint scan hoga. Free hai ye process, koi paisa nahi lagta.'
  },
  {
    q: 'Bina OTP ke payment status kaise check karu?',
    a: 'Gaon ki Beneficiary List bina OTP khul jaati hai — State, District, Block, Village chun kar naam dekh sakte ho. Lekin apna personal payment status (eKYC, seeding, kist history) dekhne ke liye Know Your Status mein registration number aur registered mobile par aaya OTP chahiye. Aadhaar ya mobile number seedha daal kar status khulne wala purana tarika ab mat dhoondo, portal badal chuka hai.'
  },
  {
    q: 'Naam correction karne ke baad payment kab aayegi?',
    a: 'Dekho, naam sudharne ke baad thoda time lagta hai - kareeb 15-20 din. System update hone mein itna time leta hai. Uske baad jo bhi installments pending hain, wo arrears ke roop mein ek saath mil jayenge. Reference number save rakhna - baad mein tracking ke kaam aata hai.'
  },
  {
    q: 'Mobile number update karana free hai ya paisa lagta hai?',
    a: 'Bilkul free hai bhai! Agar purana number abhi active hai, toh online kar sakte ho. pmkisan.gov.in par jao, Edit Mobile option dhundo, OTP verify karo, naya number daal do. Agar purana number band ho chuka hai, toh CSC center jao - operator update kar dega. Wo log ₹20-30 service charge le sakte hain, lekin official charge zero hai.'
  },
  {
    q: '24vi kist kab tak aayegi mere account mein?',
    a: '24vi kist aa chuki hai - 30 October 2026 ko Banaskantha, Gujarat se release hui, aur ₹2,000 seedha DBT se khaaton mein bheje gaye. Is baar kul ₹18,690 crore se zyada rakam 9.34 crore se zyada parivaaron tak pahunchi. Agar aapke account mein abhi tak credit nahi aaya, toh pehle apna status check karo - eKYC pending ho ya bank account mein koi gadbad, toh kist atki rehti hai; woh theek karne par paisa agli batch mein aa jata hai. Aur haan, 25vi kist ki abhi koi official tareekh announce nahi hui hai, uska intezar chal raha hai. Bahut der ho gayi ho toh helpline 155261 par call karo ya CSC center jao.'
  },
];

export default function PmKisanMasterGuide2026({ article }: { article: ArticleMeta }) {

  return (
    <>

      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">PM Kisan Complete Guide</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Master Guide 2026</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            PM Kisan Guide 2026: Registration, eKYC, Status Aur Payment Fix. Sab Ek Jagah
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>Updated: {fmtDate(MODIFIED)}</span>
            <span>25 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl py-8">

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src={article.ogImage || '/images/articles/pm-kisan-complete-guide/hero.webp'}
            alt="PM Kisan scheme complete guide 2026, registration, eKYC, payment status, problem solutions"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '420px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            PM Kisan Master Guide 2026. Har Problem Ka Ek Saath Hal
          </p>
        </div>

        <div className="my-6 p-5 bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-400 dark:border-amber-700 border-l-[6px] rounded-xl">
          <h2 className="text-base font-black text-amber-800 dark:text-amber-300 mb-2">Sach Baat</h2>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed mb-2">
            ₹6,000 saal ke hain, teen kiston mein. Rukawat aksar rakam par nahi, record par aati hai — eKYC adhoori, naam ki spelling alag, ya bank seeding band.
          </p>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
            Isiliye ye page registration se shuru nahi hota. Pehle ye dekho ki aapka record kahan atka hai, phir wahi wala hissa padho. Baaki sab baad mein.
          </p>
        </div>

        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-8">
          Aaj ki sthiti, 29 December 2026 ko check ki hui: 24vi kist 30 October 2026 ko ja chuki hai, aur 25vi kist ki official tareekh abhi tak announce nahi hui — December ki koi pakki tareekh batane wala page ya video andaza laga raha hai, elaan nahi suna raha. Scheme 2030-31 tak chalegi, ye faisla ho chuka hai, to intezar sirf date ka hai, scheme band hone ka nahi. Tareekh aate hi <Link href="/articles/hi/pm-kisan-25vi-kist" className="text-[var(--color-primary)] underline font-medium">25vi kist wale page</Link> par sabse pehle update milega, aur pushti hamesha <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] underline font-medium">pmkisan.gov.in</a> se hi karna.
        </p>

        <section className="mb-8">
          <SH>₹6,000 Se ₹12,000 Hoga Kya? Budget 2027 Wali Baat</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Budget qareeb aate hi ye sawal har saal uthata hai, aur is saal bhi uth raha hai. Seedha jawab: <strong>29 December 2026 tak rakam badhane ka koi official elaan nahi hua hai.</strong> July 2026 mein Cabinet ne scheme 2030-31 tak badhayi, lekin raqam wahi rakhi — saal ke ₹6,000, teen kiston mein ₹2,000. ₹12,000 wali baat ek sansadiya samiti ki sifarish aur kisan sangathanon ki maang se aati hai; sifarish aur sarkari faisla do alag cheezein hain.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Agla mauka 1 February 2027 ka Budget hai. Us din tak koi video ya forward &ldquo;₹12,000 pakka&rdquo; kahe to use khabar mat samjho. Asli badlav hoga to Budget bhashan aur phir <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] underline font-medium">pmkisan.gov.in</a> par dikhega — aur tab 25vi kist bhi nayi raqam se aayegi ya purani se, ye bhi wahi se saaf hoga. Tab tak hisaab ₹2,000 par hi rakho.
          </p>
        </section>

        <section className="mb-8">
          <SH>PM Kisan Kya Hai? (PM Kisan Samman Nidhi Scheme)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Central government ki ek scheme hai ye. <strong>PM Kisan Samman Nidhi</strong> ke naam se bhi jaani jaati hai. Har saal ₹6,000 milte hain - teen installments mein (har 4 mahine mein ₹2,000). Seedha aapke bank account mein aata hai paisa.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Fayda us kisan parivar ko milta hai jiske naam zameen ka record hai; zameen chhoti ho ya badi, rakam wahi ₹6,000 rehti hai. Sirf batai par kheti karne se apne aap eligibility nahi ban jaati — state ke land record mein naam hona asal shart hai, isliye registration se pehle khatauni wala naam zaroor mila lo.
          </p>
          <IB>
            <strong>Gaur Karein:</strong> Ye loan nahi hai bhai. Wapas nahi karna padega. Pure tarah free hai. Government ka gift hai kisanon ke liye.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Kaun Eligible NAHI Hai. Pehle Ye Dekh Lo</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Bahut log apply kar dete hain aur baad mein recovery notice aata hai. Scheme ke official guidelines mein ek exclusion list hai. In categories mein aate ho toh paisa milega hi nahi, aur galti se mil gaya toh wapas dena padega:
          </p>
          <ul className="space-y-2 mb-4">
            {[
              'Income tax bharne wale, pichhle assessment year mein tax file kiya hai toh out',
              'Serving ya retired government employee (Group D / Class IV chhod kar)',
              '\u20B910,000 ya usse zyada monthly pension pane wale retired log',
              'Doctor, engineer, vakil, CA, architect, jo practice kar rahe hain',
              'Constitutional post wale, current ya former MP, MLA, minister, mayor waghera',
              'Institutional landholder, zameen kisi trust/company/sanstha ke naam ho',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-xs text-[var(--color-text-muted)]">
                <span className="text-red-600 dark:text-red-400 font-bold shrink-0">✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Log aksar ye miss kar dete hain. Benefit <strong>parivar</strong> ke hisaab se milta hai, vyakti ke hisaab se nahi. Parivar matlab pati, patni aur nabalig bachche. Dono ke naam zameen hai tab bhi ghar mein ek hi member ko ₹6,000 milenge. Poora rule <Link href="/rajya-yojana/pm-kisan-pati-patni-dono-ko-milega" className="text-[var(--color-primary)] underline">pati-patni wale page</Link> par samjhaya hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Agar aap exclusion list mein aate ho aur kist aa chuki hai, toh khud se surrender karna sabse safe rasta hai. Process <Link href="/articles/PmKisanVoluntarySurrenderGuide" className="text-[var(--color-primary)] underline">voluntary surrender guide</Link> mein hai. Notice aa jaye uske baad ka tarika <Link href="/articles/hi/recovery-notice" className="text-[var(--color-primary)] underline">recovery notice article</Link> mein alag se likha hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>PM Kisan Registration Process Kaise Kare?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Do tarike hain - ya toh khud online kar lo, ya CSC center jaake karwao. Dono mein se jo aapko comfortable lage.
          </p>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3 mt-6">Tarika 1: Online (Ghar Baithe)</h3>
          <StepList>
            <SI n={1}>pmkisan.gov.in kholo - mobile ya computer, jo bhi ho</SI>
            <SI n={2}>Farmers Corner dhundo, phir "New Farmer Registration" par click karo</SI>
            <SI n={3}>Aadhaar number daalo - OTP aayega, verify kar do</SI>
            <SI n={4}>Personal details bharo - naam, mobile number, address sab</SI>
            <SI n={5}>Land details - Khasra number, kitna area hai, kaunsa village</SI>
            <SI n={6}>Bank account number + IFSC code daalna mat bhoolna</SI>
            <SI n={7}>Documents upload karo - Aadhaar, Khatauni, Passbook ki photo</SI>
            <SI n={8}>Submit karo - reference number ka screenshot le kar rakh lo</SI>
          </StepList>

          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
            <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-2">
               Abhi Registration Karo
            </p>
            <p className="text-xs text-green-700 dark:text-green-400 mb-3">
              Official PM Kisan portal par jakar apna <strong>pm kisan online registration</strong> karo, redirect 10 second ka hai.
            </p>
            <OfficialLinkButton
              title="PM Kisan Registration Portal"
              message="PM Kisan portal khulne wala hai. Thoda wait karo..."
              url="https://pmkisan.gov.in"
              infoNote="Thoda wait karo. Official PM Kisan portal khulne wala hai."
              className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
            >
               Yahan Click Karo → PM Kisan Portal Khulega
            </OfficialLinkButton>
          </div>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3 mt-6">Tarika 2: CSC Center</h3>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Nazdeeki CSC center jaao. Operator sab kuch karega - aapko bas documents dene hain. Charge ₹20-50 lagta hai normally. Agar koi ₹100+ maange toh complaint karo - ye galat hai.
          </p>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl mb-4">
            <p className="font-bold text-blue-800 dark:text-blue-300 text-sm mb-2">Documents Le Jaao:</p>
            <ul className="text-xs text-[var(--color-text-muted)] space-y-1">
              <li>✓ Aadhaar card (original + photocopy dono)</li>
              <li>✓ Khatauni / Khasra / 7/12 - jo bhi aapke paas ho</li>
              <li>✓ Bank passbook (first page ki photo)</li>
              <li>✓ Mobile number (Aadhaar se linked hona chahiye)</li>
              <li>✓ Passport size photo (2-3 le jaao)</li>
            </ul>
          </div>
          <WB>
            <strong>Ye Baat Gaanth Baandh Lo:</strong> Registration karne ke baad 7-10 din mein status check karo. "Pending" dikhe toh wait karo - normal hai. "Rejected" dikhe toh reason dekho - kya problem hai.
          </WB>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-complete-guide/documents-checklist.webp"
            alt="PM Kisan documents checklist, registration ke liye zaroori documents"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Documents Checklist — Registration Ke Liye Zaroori Papers
          </p>
        </div>

        <section className="mb-8">
          <SH>PM Kisan eKYC Kaise Kare? (OTP + Biometric)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Bina eKYC ke payment nahi aayegi - ye yaad rakhna. 2023 se mandatory ho gaya hai. Aadhaar se aapki identity confirm hoti hai, phir hi paisa aata hai.
          </p>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3">OTP Se (Agar Mobile Linked Hai)</h3>
          <StepList>
            <SI n={1}>pmkisan.gov.in par jao - Farmers Corner mein eKYC option dhundo</SI>
            <SI n={2}>Aadhaar number daalo</SI>
            <SI n={3}>OTP aayega registered mobile par - check karo</SI>
            <SI n={4}>OTP enter karo, phir Submit dabao</SI>
            <SI n={5}>Ho gaya! Bas 2 minute ka kaam hai</SI>
          </StepList>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3 mt-6">Biometric Se (Agar Mobile Linked Nahi)</h3>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            CSC center jaao. Wahan fingerprint scan hoga. ₹20-30 charge lag sakta hai. 24 ghante mein complete ho jata hai.
          </p>
          <DB>
            <strong>Khatre Ki Ghanti:</strong> eKYC free hai - ye government ne bola hai. Koi ₹100+ maange toh fraud hai. 155261 par usi din complaint karo. Waise, PM Kisan ke naam par chalne wali fake schemes bhi bahut hain. Jaise <Link href="/yojana/pm-kisan-khad-yojana-11000-sach" className="underline font-bold">₹11,000 wali &ldquo;Khad Yojana&rdquo;</Link>, jo officially exist hi nahi karti.
          </DB>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-complete-guide/ekyc-process.webp"
            alt="PM Kisan eKYC process. OTP and biometric verification methods"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            eKYC Process. OTP aur Biometric Dono Tarike
          </p>
        </div>

        <section className="mb-8">
          <SH>PM Kisan Payment Status Check Kaise Kare?</SH>
          <StepList>
            <SI n={1}>pmkisan.gov.in kholo - Farmers Corner mein jao</SI>
            <SI n={2}>Know Your Status kholo</SI>
            <SI n={3}>Registration number daalo, registered mobile par aaya OTP bharo</SI>
            <SI n={4}>eKYC, land seeding, bank seeding aur kist history — sab ek screen par milega</SI>
          </StepList>

          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 dark:border-blue-700 rounded-xl">
            <p className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-2">
               Status Check Karo
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-400 mb-3">
              Official portal par jakar apna <strong>pm kisan payment status check</strong> karo (portal 10 second mein khul jaata hai).
            </p>
            <OfficialLinkButton
              title="PM Kisan Status Check"
              message="PM Kisan portal khulne wala hai. Thoda wait karo..."
              url="https://pmkisan.gov.in/BeneficiaryStatus.aspx"
              infoNote="Thoda wait karo. Official PM Kisan portal khulne wala hai."
              className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
            >
               Yahan Click Karo → Status Check Hoga
            </OfficialLinkButton>
          </div>

          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Matlab</th>
                  <th className="p-3 text-left">Kya Karein</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Active', 'Sab theek hai - payment aayegi', 'Bas wait karo'],
                  ['Pending', 'Verification chal rahi hai', '7-15 din wait karo'],
                  ['Rejected', 'Koi problem hai', 'Reason dekho, fix karo'],
                  ['DBT Failed', 'Bank account mein dikkat', 'NPCI seeding check karo'],
                ].map(([status, meaning, action], i) => (
                  <tr key={status} className={i % 2 === 0 ? 'bg-[var(--color-card)]' : 'bg-[var(--color-bg-alt)]'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-bold text-xs text-[var(--color-text)]">{status}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{meaning}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-green-700 dark:text-green-400 font-medium">{action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-8">
          <SH>Payment Kyun Nahi Aayi?, 5 Reasons</SH>
          <div className="space-y-3">
            {[
              { reason: 'eKYC Pending', fix: 'eKYC nipta lo - portal ya CSC se, dono mein se koi bhi' },
              { reason: 'Bank Account Aadhaar Se Linked Nahi', fix: 'Bank branch jao - NPCI seeding form bharo - 7 din mein ho jayega' },
              { reason: 'Naam Mismatch (Aadhaar ≠ Bank)', fix: 'Bank mein jaake naam Aadhaar jaisa karwao - exact match hona chahiye' },
              { reason: 'Land Record Issue', fix: 'Pehle portal par land seeding status dekho - pending hai toh Khatauni update karwao patwari se, phir dobara apply karo' },
              { reason: 'Account Dormant', fix: 'Bank jao - account activate karo, phir check karo' },
            ].map(({ reason, fix }) => (
              <div key={reason} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-4">
                <p className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">{reason}</p>
                <p className="text-xs text-green-700 dark:text-green-400"><strong>Fix:</strong> {fix}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-complete-guide/payment-success.webp"
            alt="PM Kisan payment success. ₹2000 credited to bank account"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Payment Success. ₹2,000 Direct Bank Account Mein
          </p>
        </div>

        <section className="mb-8">
          <SH>PM Kisan Naam Correction Kaise Kare?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Registration mein typing mistake ho gayi? Koi baat nahi - ye common hai. Online theek ho jata hai, bina kahin jaaye.
          </p>
          <StepList>
            <SI n={1}>pmkisan.gov.in kholo - Farmers Corner mein jao</SI>
            <SI n={2}>"Edit Aadhaar Details" par click karo</SI>
            <SI n={3}>Name Correction select karo</SI>
            <SI n={4}>Aadhaar card saamne rakh ke EXACT naam type karo - ek letter bhi galat mat likhna</SI>
            <SI n={5}>Aadhaar scan upload karo</SI>
            <SI n={6}>Submit karo - 15-20 din mein update ho jayega</SI>
          </StepList>
          <IB>
            <strong>Bhoolna Mat:</strong> Aadhaar mein jo likha hai, wahi daalna hai. "RAMESH KUMAR" hai toh "RAMESH KUAMR" mat likhna. Ek letter bhi galat hua toh phir se problem aayegi.
          </IB>
        </section>

        <section className="mb-8">
          <SH>PM Kisan Rejected List Fix Kaise Kare?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Pehle reason dekho portal par - kyun reject hua. Phir usko fix karo.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {[
              { issue: 'Land Record Problem', solution: 'Khatauni update karwao - phir Re-apply karo' },
              { issue: 'eKYC Nahi Hui', solution: 'eKYC complete karo - 2 minute ka kaam hai' },
              { issue: 'Bank Account Issue', solution: 'NPCI seeding karwao bank se' },
              { issue: 'Documents Clear Nahi', solution: 'Clear scan upload karo - dhundhla mat hona chahiye' },
            ].map(({ issue, solution }) => (
              <div key={issue} className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-2">{issue}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{solution}</p>
              </div>
            ))}
          </div>
          <WB>
            <strong>Chhoti Baat, Bade Kaam Ki:</strong> CSC ya Block Agriculture Office se help lo. Wo log manually check karke bata denge ki exactly kya problem hai aur kaise fix karni hai.
          </WB>
        </section>

        <section className="mb-8">
          <SH>PM Kisan Mobile Number Change Kaise Kare?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Purana number band ho gaya? Koi baat nahi - update ho jata hai.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <h3 className="font-black text-green-800 dark:text-green-300 text-sm mb-2">Online (Agar Purana Number Active Hai)</h3>
              <p className="text-xs text-[var(--color-text-muted)]">pmkisan.gov.in par jao - Edit Mobile option dhundo - OTP verify karo - naya number daal do</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
              <h3 className="font-black text-blue-800 dark:text-blue-300 text-sm mb-2">CSC Se (Agar Purana Number Band Hai)</h3>
              <p className="text-xs text-[var(--color-text-muted)]">CSC center jao - operator update kar dega - ₹20-30 charge lag sakta hai</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SH>Purani Installments Ka Hisaab</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Kitni aayi, kitni pending - sab check kar sakte ho. Complete history mil jayegi.
          </p>
          <StepList>
            <SI n={1}>pmkisan.gov.in kholo - Farmers Corner mein jao</SI>
            <SI n={2}>Know Your Status kholo, registration number aur OTP se login karo</SI>
            <SI n={3}>Neeche installment history wala hissa dekho</SI>
            <SI n={4}>Complete table dikh jayegi:</SI>
          </StepList>
          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Installment</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-green-50 dark:bg-green-900/20">
                  <td className="p-3">21vi Kist</td>
                  <td className="p-3">₹2,000</td>
                  <td className="p-3 text-green-700">Paid</td>
                  <td className="p-3">19 November 2025</td>
                </tr>
                <tr className="bg-green-50 dark:bg-green-900/20">
                  <td className="p-3">22vi Kist</td>
                  <td className="p-3">₹2,000</td>
                  <td className="p-3 text-green-700">Paid</td>
                  <td className="p-3">13 March 2026</td>
                </tr>
                <tr className="bg-green-50 dark:bg-green-900/20">
                  <td className="p-3">23vi Kist</td>
                  <td className="p-3">₹2,000</td>
                  <td className="p-3 text-green-700">Paid</td>
                  <td className="p-3">20 June 2026</td>
                </tr>
                <tr className="bg-green-50 dark:bg-green-900/20">
                  <td className="p-3">24vi Kist</td>
                  <td className="p-3">₹2,000</td>
                  <td className="p-3 text-green-700">Paid</td>
                  <td className="p-3">30 October 2026</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-4 mb-3">
            Table mein gap dekho. November se March char mahine, March se June teen, aur June se October phir char mahine. Rule saal mein teen kist ka hai, par zameen par timing aage-peeche hoti rehti hai. 24vi kist 30 October 2026 ko release ho chuki hai, isliye table mein woh bhi &quot;Paid&quot; hai. Live update <Link href="/articles/PmKisan24viKist2026" className="text-[var(--color-primary)] underline font-medium">24vi kist page</Link> par rehta hai.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Table mein apni koi kist &quot;Paid&quot; dikh rahi hai par account mein paisa nahi aaya. To wajah teen jagah se ek hoti hai: <Link href="/articles/PmKisanPaymentFailedFix2026" className="text-[var(--color-primary)] underline">payment failed</Link> (bank/NPCI ka issue), <Link href="/articles/PmKisanEkycOnline2026" className="text-[var(--color-primary)] underline">eKYC pending</Link>, ya <Link href="/articles/PmKisanLandSeedingForm" className="text-[var(--color-primary)] underline">land seeding</Link> atka hua. Teeno ka poora fix apne page par hai.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-complete-guide/state-map.webp"
            alt="PM Kisan state-wise beneficiary map, sabhi states ka status"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            State-wise PM Kisan Beneficiaries Map
          </p>
        </div>

        <section className="mb-8">
          <SH>10 Common Problems. Quick Fixes</SH>
          <div className="space-y-2">
            {[
              'OTP nahi aa raha - Mobile Aadhaar se linked hai? Pehle ye check karo',
              'Portal slow hai - Subah 6-8 AM try karo - server load kam hota hai',
              'Naam update nahi ho raha - 15-20 din wait karo - system time leta hai',
              'Bank account change karna hai - Branch jaake karwao, phir portal par update karo',
              'Land record online nahi hai - Patwari se update karwao pehle',
              'Duplicate registration - Helpline 155261 par call karo - wo log dekh lenge',
              'Payment aayi lekin account mein nahi dikh rahi - 3-5 din wait karo - bank process karta hai',
              'Account band ho gaya - Naya account kholo - portal par update karo',
              'eKYC fail ho rahi hai - CSC jaake biometric karo - OTP wala kaam nahi kar raha',
              'Status "Inactive" dikh raha hai - Block office jao - wo log manually check karenge',
            ].map((problem, i) => (
              <div key={i} className="flex gap-2 p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg">
                <span className="text-green-600 dark:text-green-400 font-bold shrink-0">{i + 1}.</span>
                <span className="text-xs text-[var(--color-text-muted)]">{problem}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <SH>PM Kisan Helpline Number Aur Help Kahan Se Le?</SH>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <p className="font-black text-green-800 dark:text-green-300 text-sm mb-2">Helpline</p>
              <p className="text-xs text-[var(--color-text-muted)]">155261 (Toll Free)</p>
              <p className="text-xs text-[var(--color-text-muted)]">Mon-Sat, 9 AM - 6 PM</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
              <p className="font-black text-blue-800 dark:text-blue-300 text-sm mb-2">Email</p>
              <p className="text-xs text-[var(--color-text-muted)]">pmkisan-ict@gov.in</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl">
              <p className="font-black text-purple-800 dark:text-purple-300 text-sm mb-2">Block Office</p>
              <p className="text-xs text-[var(--color-text-muted)]">Block Agriculture Officer</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
              <p className="font-black text-amber-800 dark:text-amber-300 text-sm mb-2">CSC Center</p>
              <p className="text-xs text-[var(--color-text-muted)]">Nazdeeki CSC jaao</p>
            </div>
          </div>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-complete-guide/rejection-fix.webp"
            alt="PM Kisan rejection fix guide, application reject hone par kya karein"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Rejection Fix. Application Reject Hone Par Kya Karein
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Aksar Puche Jane Wale Sawal
          </h2>
          <FAQBlock faqs={FAQS_DATA} variant="inline" caption="PM Kisan Master Guide FAQ 2026" />
        </section>

        <div className="my-8 p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-400 dark:border-green-700 rounded-2xl">
          <h3 className="font-black text-green-800 dark:text-green-300 text-lg mb-3">Payment Rukne Ki Teen Wajahein. Aur Teeno Ka Ilaaj</h3>
          <p className="text-sm text-green-800 dark:text-green-300 leading-relaxed mb-3">
            Is guide mein jitne bhi problems cover hue, unme se lagbhag har atki payment in teen mein se kisi ek par jaakar rukti hai:
          </p>
          <ol className="space-y-2 text-sm text-green-800 dark:text-green-300 list-decimal list-inside">
            <li>eKYC pending, portal par OTP se ya CSC par biometric se complete karein</li>
            <li>NPCI seeding nahi hui — bank branch se “DBT enabled” confirm karwayein</li>
            <li>Naam teeno record mein alag. Aadhaar, bank aur PM Kisan mein spelling tak same karwayein</li>
          </ol>
          <p className="text-sm text-green-800 dark:text-green-300 leading-relaxed mt-3">
            Naye registration se pehle bhi yahi teen cheezein pehle se durust kar lena sabse zyada time bachata hai.
          </p>
        </div>

        <div className="my-6 p-5 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 dark:border-blue-700 border-l-[6px] rounded-xl">
          <h3 className="text-base font-black text-blue-800 dark:text-blue-300 mb-2">
             PM Kisan Official Portal
          </h3>
          <p className="text-xs text-blue-700 dark:text-blue-400 mb-3">
            <strong>PM Kisan registration</strong>, <strong>eKYC</strong>, <strong>payment status check</strong>, ya koi bhi kaam ke liye official portal par jaayein, countdown ke baad aap seedhe pmkisan.gov.in par honge.
          </p>
          <OfficialLinkButton
            title="PM Kisan Official Portal"
            message="PM Kisan portal khulne wala hai. Thoda wait karo..."
            url="https://pmkisan.gov.in"
            infoNote="Thoda wait karo. Official PM Kisan portal khulne wala hai."
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
             Yahan Click Karo → PM Kisan Portal Khulega
          </OfficialLinkButton>
        </div>

        <CalcBanner
          title="Apna Benefit Calculate Karo"
          desc="Kitni installments mili, kitni pending. Sab jaano"
          primaryCta={{ href: '/calculator/pm-kisan-benefit', label: 'Calculator Kholo →' }}
          secondaryCta={{ href: '/calculator', label: 'Sab Utilities' }}
        />

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="PmKisanMasterGuide2026" />
        <BottomNav extraLinks={[
          { href: '/articles/PmKisan24viKist2026', l: '24vi Kist' },
          { href: '/articles/PmKisanBeneficiaryList2026', l: 'Beneficiary List' },
          { href: '/articles/pm-kisan-fto-generated-ka-matlab-kya-hai', l: 'FTO Guide' },
        ]} />
        <Disclaimer k="PmKisanMasterGuide2026" />
      </div>
    </>
  );
}
