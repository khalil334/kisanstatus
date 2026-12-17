import Link from 'next/link';
import Image from 'next/image';
import { SI, StepList, SH, GovLink, AuthorBox, BottomNav, Disclaimer, CalcBanner, FAQBlock } from '@/components/ArticleShared';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME } from '@/lib/site-config';
const PUBLISHED = '2026-06-21T07:43:48+05:30';
const MODIFIED = '2026-12-17T10:30:00+05:30';

function fmtDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const RELATED_CARDS = [
  {
    slug: 'PmKisan24viKist2026',
    title: 'PM Kisan 24vi Kist Status',
    desc: 'Apna ₹2000 installment status aur eKYC errors abhi fix karein.',
  },
  {
    slug: 'KisanRinKahaSeLe2026',
    title: 'Kisan Loan Kahan Se Milega',
    desc: 'Mudra aur KCC ke beech sahi agriculture loan choice kaise karein.',
    emoji: ''
  },
  {
    slug: 'AgriStackKyaHai2026',
    title: 'Digital Kisan ID (AgriStack)',
    desc: 'Unified ID banakar fast-track loan approval kaise paayein.',
  },
];

const FAQS_DATA = [
  {
    q: 'Tenant farmer hoon, zameen malik NOC nahi de raha, kya option hai?',
    a: 'Kuch states (jaise Bihar aur UP) mein Gram Pradhan ya Patwari ka certificate NOC ki jagah acceptable hota hai. Apne Block Agriculture Officer (BAO) se puchkar written confirmation lein, sirf verbal assurance par depend na karein.',
  },
  {
    q: 'Kisan Credit Card approve ho gaya lekin paisa nikaalne par 7% byaj lag raha hai. 4% kab milega?',
    a: '4% effective rate sirf tab milta hai jab aap due date se pehle poora amount repay karte hain. Prompt Repayment Incentive (3% subvention) repayment ke baad account mein credit hota hai, upfront nahi. Ek bhi installment late hui toh us cycle ka full 7% byaj lagega.',
  },
  {
    q: '₹2 lakh se zyada limit chahiye lekin collateral (zameen) nahi hai. Kya karein?',
    a: 'Do options hain. Pehla: Joint Liability Group (JLG) banakar apply karein, jisme 3-5 farmers milkar cross-guarantee dete hain. Group guarantee collateral ki jagah kaam karti hai. Doosra: pehle ₹2 lakh ki collateral-free limit lekar 2 season clean repayment banao, review me enhancement ke waqt bank ka bharosa wahi history hai. Teesra rasta 1 January 2027 se khul raha hai: RBI ke naye framework me collateral-free limit ₹3 lakh tak badh sakti hai, jahan fasal ya stock ki hypothecation ho aur bank ke paas formal recovery mechanism ho — apne bank se poochhein ki ye aap par laagu hota hai ya nahi. Zameen ke bina ₹2L se upar seedha jump mushkil hai, ye sach pehle jaan lo.',
  },
  {
    q: 'Dairy farming ya poultry ke liye Kisan Credit Card mil sakta hai?',
    a: 'Haan, bilkul. Ye card ab allied activities ko cover karta hai. Dairy, poultry, fisheries, aur mushroom cultivation sab included hain. Limit alag calculate hoti hai based on unit size aur animal count.',
  },
  {
    q: 'Jansamarth portal se KCC apply karna better hai ya seedha bank jaana?',
    a: 'Jansamarth (jansamarth.in) ek single window hai jahan se application aapke chune hue bank tak pahunchti hai. Documents clean hain toh online theek hai. Lekin land record ya naam mismatch jaisa koi bhi issue hai toh branch route lo, wahan galti counter par hi pakdi jaati hai, portal par hafton baad reject hokar aati hai.',
  },
  {
    q: 'Kisan Credit Card yojana kab shuru hui thi?',
    a: 'August 1998 me — 1998-99 ke Budget me iska ailaan hua tha aur NABARD ne model scheme bankon ko August 1998 me bheji thi. Shuru me sirf fasal ke liye tha; 2018-19 se dairy, machli-palan aur poultry bhi isme jud gaye, aur 2012 me electronic KCC (e-KCC) aaya.',
  },
];

export default function KisanCreditCardOnlineApply2026({ article }: { article: ArticleMeta }) {
  return (
    <>
      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">Kisan Credit Card Guide</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">KCC Loan Guide 2026</span>

          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            Kisan Credit Card 2026: 4% Byaj, Online Apply & Limits
          </h1>

          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>Updated: {fmtDate(MODIFIED)}</span>
            <span>12 min read</span>
            <span>✓ Facts verified: 17/12/2026</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl py-8">

        <div className="my-6 p-5 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-xl">
          <p className="text-sm md:text-base text-blue-900 dark:text-blue-100 leading-relaxed font-medium">
            <strong>Quick Answer:</strong> Kisan Credit Card (KCC) 2026 ek government-backed short-term loan hai. ₹3 lakh tak ke short-term agri-loan par 7% base rate lagta hai, aur time par chukane par 3% subvention ke saath <strong>4% effective byaj</strong> banta hai. Budget 2025-26 me ₹5 lakh tak ki limit ka ailaan hua tha, lekin uska notification abhi tak nahi aaya — isliye 2025-26 ke liye operative limit ₹3 lakh hi hai (RBI circular, 13 January 2026), aur 7% wala rate bhi usi ₹3 lakh tak lagta hai; usse upar ka hissa bank ke normal rate par milega. Beej, khaad aur kheti ke kharchon ke liye ₹2 lakh tak collateral-free loan milta hai. Apply karne ke liye Aadhaar, updated land records (Khatauni), aur bank passbook sabse zaroori documents hain.
          </p>
        </div>

        <div className="my-6 p-5 bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-800 rounded-xl">
          <h2 className="text-base font-black text-green-900 dark:text-green-200 mb-2">December 2026 mein apply karne se pehle ye ek baat bank se likhit mein confirm karo</h2>
          <p className="text-sm text-green-900 dark:text-green-100 leading-relaxed mb-3">
            Internet par kahin ₹3 lakh, kahin ₹5 lakh likha milega, aur dono ke peeche sarkari kagaz hai. PIB ke March 2026 backgrounder mein MISS limit ₹5 lakh tak badhane ki baat hai, lekin RBI ka 13 January 2026 wala operating circular 7% wale fayde ko abhi ₹3 lakh tak ki overall limit par rakhta hai. Matlab saaf hai: card ki limit zyada ho sakti hai, par sasta byaj kis hisse par milega, ye aapke bank ke sanction letter se tay hoga. Apply karte waqt poochho — kitni limit, kis hisse par 7%, aur time par chukane par 4% wala fayda kis rakam tak. Jawab kagaz par lo, munh-zabani par mat ruko.
          </p>
          <p className="text-sm text-green-900 dark:text-green-100 leading-relaxed mb-4">
            Online rasta JanSamarth hai. Kuch rajyon mein wahan Farmer ID se consent maanga ja sakta hai taaki zameen/fasal ka record bank tak jaye — ye consent sirf official portal par, apne mobile ke OTP se do. Koi agent ya website OTP maange to wahi ruk jao; KCC ke liye kisi ko commission nahi dena hota.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.jansamarth.in" target="_blank" rel="noopener noreferrer" className="inline-block bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-lg">JanSamarth par KCC Apply Karo</a>
            <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="inline-block bg-white dark:bg-transparent border border-green-700 text-green-800 dark:text-green-200 text-sm font-bold px-4 py-2 rounded-lg">pmkisan.gov.in (Official)</a>
          </div>
        </div>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src={article.ogImage || '/images/kisan-credit-card-apply-online-hero.webp'}
            alt="Kisan Credit Card application process 2026, 4% subsidized interest rate facility for kisans"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '420px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Kisan Credit Card, 4% Effective Rate, ₹2 Lakh Tak Collateral-Free
          </p>
        </div>

        <div className="my-6 p-5 bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-400 dark:border-amber-700 border-l-[6px] rounded-xl">
          <h2 className="text-base font-black text-amber-800 dark:text-amber-300 mb-2">Approval Ki Speed Documents Par Tikti Hai</h2>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed mb-2">
            Complete documents ke saath application seedha process me jaati hai. Exact din bank ke internal process par depend karte hain, isliye is guide me koi fixed “itne din me approval” ka vaada nahi hai.
          </p>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
            Lekin incomplete documents ka matlab pakka delay hai: har visit par koi na koi kami nikalti hai aur chakkar badhte jaate hain. Do sabse common atkav. Aadhaar/bank/land record me naam ka mismatch, aur purana ya un-updated land record. Yeh guide inhi problems ko pehle se solve karne par focus karti hai.
          </p>
        </div>

        <section className="mb-8">
          <SH>Kisan Credit Card (KCC) Kya Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek galatfehmi pehle door kar lein. Yeh koi personal ya business loan nahi hai. RBI aur NABARD ne isse specifically kheti ke cash-flow gaps ko cover karne ke liye design kiya hai. Chahe Kharif ki buwai ho ya Rabi ki katai, KCC aapko local sahukar ke 24-36% byaj se bachata hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Banks ke paas directive hai ki eligible kisanon ko yeh facility deni hi hogi. Agar koi branch arbitrary reason dekar reject karti hai, toh unhe written justification dena padta hai.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-center">
              <p className="font-black text-green-800 dark:text-green-300 text-2xl mb-1">4%</p>
              <p className="text-xs text-[var(--color-text-muted)]">Effective Interest Rate</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl text-center">
              <p className="font-black text-blue-800 dark:text-blue-300 text-2xl mb-1">₹3L</p>
              <p className="text-xs text-[var(--color-text-muted)]">Operative Subvention Limit, FY 2025-26</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-center">
              <p className="font-black text-amber-800 dark:text-amber-300 text-2xl mb-1">6 Yr</p>
              <p className="text-xs text-[var(--color-text-muted)]">Composite Tenure, 1 Jan 2027 Se</p>
            </div>
          </div>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Byaj Ka Asli Hisaab:</strong> Base rate 7% hota hai. Agar aap due date se pehle poora amount chuka dete hain, toh government 3% subvention deti hai. Matlab, ₹3 lakh ke loan par saalana byaj sirf ₹12,000 aata hai. Wahi local moneylender se ₹72,000 se upar lagta. Yeh saalana ₹60,000+ ki bachat hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek chhota example aur. Maan lijiye aapne ₹1 lakh nikala aur 11 mahine baad poora chuka diya. Bank pehle 7% ke hisaab se byaj calculate karega, lagbhag ₹6,400. Repayment time par hone ki wajah se 3% Prompt Repayment Incentive (PRI) wapas aapke account mein credit hoga. Lagbhag ₹2,750. Net kharcha: ₹3,650 ke aaspaas, yaani effectively 4%. Dhyan rahe: PRI <em>baad mein refund</em> hota hai, upfront discount nahi. Isliye statement mein pehle 7% dikhe toh ghabraiye mat. Interest subvention scheme ki official details ke liye{' '}
            <a href="https://www.agriwelfare.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline font-medium">Ministry of Agriculture (agriwelfare.gov.in)</a>{' '}aur RBI ke Modified Interest Subvention Scheme circulars dekhein.
          </p>
        </section>

        <section className="mb-8">
          <SH>Application Se Disbursal Tak. Bank Ke Andar Kya Hota Hai</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            KCC application har bank me lagbhag ek hi process se guzarti hai. Neeche wo stages hain jo application ke baad bank ke andar chalte hain. In stages ka structure banks ke KCC application flow aur government ke KCC saturation drive guidelines par based hai. Har stage me kitne din lagenge, ye aapke bank aur documents ki taiyari par depend karta hai — koi fixed guarantee nahi hoti.
          </p>
          <div className="space-y-3 mb-4">
            <div className="flex gap-3 text-sm">
              <span className="font-black text-green-700 dark:text-green-400 whitespace-nowrap">Stage 1</span>
              <p className="text-[var(--color-text-muted)]"><strong>Document check.</strong> Branch par sabse pehle land record (Khatauni/Khasra ya state ka equivalent) check hota hai. Sabse common atkav yahi hai: record purana hai, ya mutation update nahi hua (zameen abhi bhi pita/dada ke naam par hai). Aisi halat me bank pehle fresh record maangta hai. Isliye apply karne se <em>pehle</em> apne state ke bhulekh portal ya tehsil se record update karwa lena sabse zyada time bachata hai.</p>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="font-black text-green-700 dark:text-green-400 whitespace-nowrap">Stage 2</span>
              <p className="text-[var(--color-text-muted)]"><strong>Application + verification.</strong> Form ke saath bank PM Kisan beneficiary status aur KYC verify karta hai. Agar aapka PM Kisan eKYC pehle se complete hai to ye step aasaan ho jaata hai. Acknowledgement receipt le lein; follow-up isi se hota hai.</p>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="font-black text-green-700 dark:text-green-400 whitespace-nowrap">Stage 3</span>
              <p className="text-[var(--color-text-muted)]"><strong>Field verification.</strong> Bank ka staff/agent plot ka physical verification karta hai. Ye step normally skip nahi hota, chahe documents kitne bhi complete hon.</p>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="font-black text-green-700 dark:text-green-400 whitespace-nowrap">Stage 4</span>
              <p className="text-[var(--color-text-muted)]"><strong>Limit sanction.</strong> Limit “scale of finance” se nikalti hai. Har district ki technical committee crop-wise per-acre limit tay karti hai, isliye same 2 acre par alag district me alag limit ban sakti hai. Sanction ke baad card aur passbook issue hote hain.</p>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="font-black text-green-700 dark:text-green-400 whitespace-nowrap">Stage 5</span>
              <p className="text-[var(--color-text-muted)]"><strong>Disbursal.</strong> Approved limit KCC account me available ho jaati hai. Zaroorat ke hisaab se nikaliye, byaj sirf nikale hue amount par lagta hai.</p>
            </div>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Seedha sabak: total time ka sabse bada hissa aksar Stage 1 me jaata hai. Land record pehle se fresh ho to baaki process bank ke internal SLA par chalta hai. Exact din apne branch se poochhein, aur acknowledgement number ke saath follow-up karein.
          </p>
        </section>

        <section className="mb-8">
          <SH>SBI vs PNB vs Gramin Bank vs Cooperative. Kahan Se Lein?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Interest rate sab jagah same hai. 7% base, prompt repayment par 4% effective. Farak service, speed aur ground behaviour mein hai.
          </p>
          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Bank Type</th>
                  <th className="p-3 text-left">Strength</th>
                  <th className="p-3 text-left">Dhyan Rakhein</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['SBI', 'YONO Krishi se online apply, ATM-cum-KCC card, sabse zyada branches', 'Rush zyada, subah jaayein; documents perfect hone par hi fast'],
                  ['PNB / BOB', 'Digital process theek, processing generally smooth', 'Chhoti branches mein agriculture desk ek hi officer ke paas hota hai'],
                  ['Gramin Bank (RRB)', 'Local land records se familiar, kisan-friendly staff', 'Online portal aksar kaam nahi karta, branch hi jaana padega'],
                  ['Cooperative Bank', 'Society-level pehchaan kaam aati hai. Local verification aasaan; processing time apni society/branch se confirm karein', 'Cash withdrawal network chhota; digital services limited'],
                ].map(([bank, plus, minus], i) => (
                  <tr key={bank} className={i % 2 === 1 ? 'bg-[#F6FBF6] dark:bg-gray-700' : 'bg-white dark:bg-gray-800'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-bold text-[var(--color-text)]">{bank}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{plus}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{minus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek practical rule: <strong>jahan aapka savings account pehle se hai aur PM Kisan ki kist aati hai, wahin se KCC lo.</strong> Us bank ke paas aapki transaction history hai, NPCI seeding done hai. Verification ka aadha kaam pehle se ho chuka hai. Naye bank mein jaane par sab kuch zero se shuru hota hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Doosra rasta hai <a href="https://www.jansamarth.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline font-medium">Jansamarth portal</a>, government ka single-window loan portal jahan KCC samet kai schemes ek jagah hain. Aap eligibility check karke apni pasand ka bank chun sakte hain, application digitally us bank tak jaati hai. Kaam karta hai, lekin yaad rakhein: final verification aur sanction phir bhi branch level par hi hota hai, toh document problem hone par aapko bulaya jaayega hi.
          </p>
        </section>

        <section className="mb-8">
          <SH>Dairy, Machli, Murgi. Pashupalan Wala KCC Alag Kaise Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            2019 se KCC sirf fasal tak seemit nahi raha. Animal Husbandry aur Fisheries walon ke liye bhi khula hai. Lekin teen baatein alag hain, jo log aksar nahi jaante:
          </p>
          <ul className="space-y-2 mb-4 text-sm text-[var(--color-text-muted)] list-disc list-inside">
            <li><strong>Zameen zaroori nahi.</strong> Dairy ke liye janwar hone ka proof (pashu bima, vet certificate, ya society membership) kaafi ho sakta hai. Bhoomiheen pashupalak bhi eligible hain.</li>
            <li><strong>Limit unit ke hisaab se banti hai</strong>, kitni bhains/gaay hain, unka daily kharcha (chara, dawai) per animal calculate hota hai. Machli palan mein pond area basis par.</li>
            <li><strong>Sirf allied activity wale KCC par</strong> subvention wali working-capital limit crop KCC se alag treat hoti hai — dono activities hain toh combined card banwao, alag-alag nahi.</li>
          </ul>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Branch par "KCC-AH" (Animal Husbandry) bolke baat shuru karein, kai baar counter staff ko lagta hai KCC matlab sirf kheti, aur woh galat form thama dete hain. Per-pashu limit kitni banti hai (bhains ₹60,249, gaay ₹40,783 wala hisaab) aur bank me exact kya bolna hai. Iska poora breakdown{' '}
            <Link href="/yojana/pashu-kisan-credit-card-apply" className="text-green-700 dark:text-green-400 underline font-medium">Pashu Kisan Credit Card wali guide</Link> me alag se likha hai. Scheme details{' '}
            <a href="https://dahd.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline font-medium">Department of Animal Husbandry (dahd.gov.in)</a> par verified hain. Dairy loan ke deeper comparison ke liye hamari{' '}
            <Link href="/articles/sbi-dairy-loan-interest-rate" className="text-green-700 dark:text-green-400 underline font-medium">SBI dairy loan guide</Link> padhein.
          </p>
        </section>

        <section className="mb-8">
          <SH>CIBIL Score Ka Sach. Kitna Matter Karta Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Chhota sawal, lamba jawab.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            KCC priority sector lending hai, isliye banks CIBIL ko personal loan jitni sakhti se nahi dekhte. ₹2 lakh tak ke collateral-free KCC mein zyada tar banks score ko decisive factor nahi banate, land record aur repayment capacity dekhi jaati hai. Lekin teen situations mein CIBIL bite karta hai:
          </p>
          <ol className="space-y-2 mb-4 text-sm text-[var(--color-text-muted)] list-decimal list-inside">
            <li><strong>Active default</strong> kisi bhi loan par, system auto-flag karega, manager ka manual override chahiye hoga.</li>
            <li><strong>Written-off ya settled account</strong> purane record mein, no-dues certificate ke bina aage badhna mushkil. Karj mafi ya OTS se khata settle hua ho to ye baat khaas taur par lagu hoti hai, aur uska poora hisaab{' '}
              <Link href="/yojana/kisan-karj-mafi-list-all-states" className="underline">karj mafi wale page</Link> par hai.</li>
            <li><strong>₹2 lakh se badi limit</strong>, yahan credit history ka weight badh jaata hai.</li>
          </ol>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Score kharab hai toh bhi raste hain: pehle chhoti limit (₹50,000–₹1 lakh) lekar 2 season clean repayment karo, enhancement ke time wahi history aapka sabse bada document ban jaati hai. Ya Joint Liability Group (JLG) route lo jisme group guarantee individual score ki kami cover karti hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Har Saal Renewal: Review, Revival Letter Aur Chukane Ki Tareekh</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            KCC 5 saal ke liye sanction hota hai — aur 1 January 2027 se RBI ka naya KCC framework laagu ho raha hai, jisme composite facility ki tenure 6 saal hogi. Us tareekh se pehle sanction hue loan purane niyamon par hi chalenge, renewal ya maturity tak. Har saal ek review hota hai; aaj tak ki practice me limit mein saalana lagbhag 10% ki badhotri hoti thi, lekin naye framework me drawing limit DLTC Scale of Finance se tay hogi — Scale of Finance same raha to automatic 10% badhotri nahi milegi. Practically iska matlab:
          </p>
          <ul className="space-y-2 mb-4 text-sm text-[var(--color-text-muted)] list-disc list-inside">
            <li>Pehle saal ₹1.5 lakh ki limit 5th saal tak ₹2 lakh ke aaspaas pahunch sakti hai. Bina naye application ke, bas review clear hota rahe. Purane niyamon ke hisaab se; naye framework me ye Scale of Finance par depend karega.</li>
            <li>Review miss kiya (bank bulaye aur aap na jaao) toh limit freeze, withdrawal ruk jaata hai.</li>
            <li>5 saal poore hone par renewal hota hai — aur 1 Jan 2027 se naye framework me tenure 6 saal ki hogi. Fresh land record aur ek simple form. Purane card ki repayment history yahan aapki sabse badi taakat hai. Ek baat saaf rahe: sirf byaj bharne par renewal nahi hoga. RBI ne "renewal based only on interest payments" wala proposal reject kar diya hai, isliye review me poora hisaab dena hoga.</li>
            <li>Crop pattern badla hai (jaise sabzi se ganna) toh review ke time batao, scale of finance alag hai, limit upar ja sakti hai.</li>
          </ul>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            1 January 2027 se aur bhi kuch badlega. Crop seasons standard ho jayenge — short-duration fasal ke liye 12 mahine, long-duration ke liye 18 mahine. Collateral-free limit ₹2 lakh hi rahegi, lekin jahan fasal ya stock ki hypothecation ho aur bank ke paas formal recovery mechanism ho, wahan ₹3 lakh tak badh sakti hai. Flexi-KCC ab allied activities (dairy, poultry, fisheries) par bhi saaf taur par laagu hoga, aur limit hamesha nearest ₹1,000 par round hogi.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek aur naya niyam jo seedha aapki jeb se juda hai: bank aapki marzi ke bina KCC account se insurance premium nahi kaat sakta. Premium deduction se pehle explicit consent zaroori hai. Agar statement me aisi koi katauti dikhe jo aapne approve nahi ki, to branch me likhit me poochhein.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Renewal ka kaam saal me ek baar, due date se pehle hota hai. SBI ke KCC niyam ke hisaab se renewal ke liye ek revival letter ya declaration deni hoti hai — usi waqt bank aapki aane wali fasal aur rakba dekh kar maximum withdrawal limit dobara tay karta hai. SBI ke khaate wale YONO app se bhi renewal kar sakte hain: YONO Krishi → Khata → KCC Review → Apply. Doosre bankon me rasta alag ho sakta hai, isliye apne bank se ek baar poochh lein. Chukane ki tareekh bhi fasal se judi hai: ek Kharif fasal ka loan 31 January tak, ek Rabi fasal ka 31 July tak, aur dono season wale loan bhi 31 July tak chukane hote hain. Tareekh nikal gayi to 4% wala fayda us cycle ke liye khatm — isiliye review wali tareekh calendar me pehle se likh leni chahiye.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            1 January 2027 se ek aur badlav: RBI ke naye framework me bankon ko KCC khaatedaaron ko digital rasta dena hi hoga — UPI, debit card, mobile banking, NEFT, RTGS aur CBDC. Matlab limit milne ke baad paisa nikaalne ke liye branch ke chakkar kam honge. Ye niyam RBI ke 19 June 2026 ke teen alag circulars me aaya hai — commercial banks, regional rural banks aur rural co-operative banks ke liye alag-alag (RBI/FIDD/2026-27/402, /404 aur /405).
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek aur cheez jo KCC ke saath free aati hai lekin log bhool jaate hain. <strong>PMFBY crop insurance ka aasan access</strong>. KCC holder ka premium bank khud debit kar sakta hai, alag se bhaag-daud nahi. Premium kitna banega, hamare <Link href="/calculator/pmfby-premium" className="text-green-700 dark:text-green-400 underline font-medium">PMFBY premium calculator</Link> se check karein.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/kisan-credit-card-eligibility-criteria.webp"
            alt="Kisan credit card eligibility criteria, who can apply, land ownership requirements"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            KCC Eligibility — Ye Card Kisko Mil Sakta Hai
          </p>
        </div>

        <section className="mb-8">
          <SH>Kisko Priority Milti Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Sab applicants ko same treatment nahi milta. Banks generally is priority order ko follow karte hain:
          </p>
          <ol className="space-y-2 mb-4 text-sm text-[var(--color-text-muted)] list-decimal list-inside">
            <li><strong>Existing PM Kisan beneficiaries</strong> (Jinka eKYC complete hai). Data already verified, fastest approval.</li>
            <li><strong>AgriStack / Digital Kisan ID holders</strong>. Land records pre-verified hote hain.</li>
            <li><strong>Existing account holders</strong> with clean repayment history.</li>
            <li><strong>New applicants</strong> without prior credit history. Full verification, 15-20 din lag sakte hain.</li>
          </ol>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Pro Tip:</strong> Agar aap Category 1 ya 2 mein aate hain, toh bank manager ko sabse pehle yeh bataein. System mein flag hota hai, jisse processing ke steps skip ho jaate hain.
          </p>
        </section>

        <section className="mb-8">
          <SH>KCC Kitna Bada Hai? 7 Crore Se Zyada Khaate</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            KCC koi chhota programme nahi hai — desh ke karodon kisan parivaar isse jude hain. Do alag-alag sarkari ginatiyan hain, aur dono ko unki tareekh ke saath padhna chahiye, warna number ulajh jaate hain.
          </p>
          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Hisaab</th>
                  <th className="p-3 text-left">Tareekh</th>
                  <th className="p-3 text-left">Khaate</th>
                  <th className="p-3 text-left">Bakaya</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white dark:bg-gray-800">
                  <td className="p-3 border-b border-[var(--color-border)] font-medium text-[var(--color-text)]">Lok Sabha jawab, Finance Ministry (Q. 2302)</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)]">31 Mar 2026</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)] font-bold">7.28 crore operative KCC</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)] font-bold">₹10.08 lakh crore</td>
                </tr>
                <tr className="bg-[#F6FBF6] dark:bg-gray-700">
                  <td className="p-3 border-b border-[var(--color-border)] font-medium text-[var(--color-text)]">PIB KCC backgrounder</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)]">11 Mar 2026</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)] font-bold">7.72 crore+ active KCC</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)] font-bold">~₹10.2 lakh crore</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Dono ginatiyan alag tareekh aur alag tareeke se bani hain — ek Lok Sabha me diye gaye RBI aur NABARD ke aankdon par hai, doosri PIB ke backgrounder ki snapshot hai — isliye inhe ek hi number samajh kar milana galat hoga. Bankon ki taraf se bhi scale saaf hai: KCC platform par 457 bank jude hain — 37 commercial, 46 regional rural aur 374 co-operative. Ab tak 1,998.7 lakh se zyada applications process hui hain, jinme 1,030 lakh co-operative bankon ki, 631.5 lakh commercial bankon ki aur 337.2 lakh RRBs ki hain.
          </p>
        </section>

        <section className="mb-8">
          <SH>2026 Limits Aur Interest Rates</SH>
          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Parameter</th>
                  <th className="p-3 text-left">2026 Value</th>
                  <th className="p-3 text-left">Note</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Base Interest Rate', '7% p.a.', 'All banks uniform'],
                  ['Effective Rate', '4% p.a.', 'Sirf prompt repayment par'],
                  ['Collateral-Free Limit', '₹2,00,000', 'Koi security nahi chahiye; 1 Jan 2027 se ₹3 lakh tak (hypothecation + formal recovery par)'],
                  ['Subvention Ceiling (MISS)', '₹3,00,000', 'RBI circular 13 Jan 2026 — FY 2025-26 ke liye operative limit; Budget 2025-26 ka ₹5 lakh ailaan abhi notify nahi hua'],
                  ['Limit Enhancement', '+10% yearly', 'Purani practice; 1 Jan 2027 se Scale of Finance ke hisaab se'],
                  ['Late Penalty', '7% full rate', 'Subvention forfeit'],
                ].map(([param, value, note], i) => (
                  <tr key={param} className={i % 2 === 1 ? 'bg-[#F6FBF6] dark:bg-gray-700' : 'bg-white dark:bg-gray-800'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-medium text-[var(--color-text)]">{param}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-[var(--color-text)] font-bold">{value}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Critical Insight:</strong> ₹2 lakh ke upar collateral maanga jaata hai. Lekin 1 January 2027 se laagu ho rahe RBI ke naye KCC framework me ye limit ₹3 lakh tak badh sakti hai — hypothecation aur formal recovery mechanism ki shart par. Ye automatic nahi hai; apne bank se likhit me poochhein ki aapke case me ye laagu hota hai ya nahi.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/kisan-credit-card-loan-limits-interest-rates.webp"
            alt="Kisan credit card loan limits and interest rates comparison, 4% effective rate"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            KCC Loan Limits Aur Interest Rates, 2026 Updated
          </p>
        </div>

        <section className="mb-8">
          <SH>Documents. Official List Vs Ground Reality</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Website par jo likha hota hai aur branch par jo maanga jaata hai, dono mein zameen-aasman ka farak hota hai.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <p className="font-black text-green-800 dark:text-green-300 text-sm mb-2">Official Required</p>
              <ul className="text-xs text-[var(--color-text-muted)] space-y-1.5">
                <li>✓ Aadhaar Card</li>
                <li>✓ PAN card</li>
                <li>✓ Bank passbook (6 months)</li>
                <li>✓ Land records (Khata/Khatauni)</li>
                <li>✓ Passport photos (2-3)</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
              <p className="font-black text-blue-800 dark:text-blue-300 text-sm mb-2">Actually Maanga Jaata Hai</p>
              <ul className="text-xs text-[var(--color-text-muted)] space-y-1.5">
                <li>✓ Tenant → NOC / lease deed</li>
                <li>✓ Joint ownership → Consent letter</li>
                <li>✓ Name mismatch → Affidavit</li>
                <li>✓ Allied activity → Vet/fishery cert</li>
                <li>✓ Old borrower → Closure letter</li>
              </ul>
            </div>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Ek Kaam Ki Baat:</strong> Hamesha 2 photocopies aur 1 digital scan apne phone mein ready rakhein. Branch ke bahar xerox machine aksar kharab hoti hai. Original documents wapas lene ke liye hamesha remind karein.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/kisan-credit-card-documents-required.webp"
            alt="Kisan credit card required documents checklist. Aadhaar, PAN, land records, passbook"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Zaroori Documents Checklist. Branch Visit Se Pehle Ready Karo
          </p>
        </div>

        <section className="mb-8">
          <SH>Application Kaise Karein</SH>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3 mt-6">Branch Visit (Recommended)</h3>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Online portals exist karte hain, lekin sach bolun? Branch visit zyada reliable hai. Kyun? Kyunki land record verification kai banks (khas kar Cooperative aur RRBs) mein abhi bhi manual hota hai. Online submit karne ke 2-3 hafte baad pata chalta hai ki document reject hua. Branch mein feedback wahin mil jaata hai aur galti usi counter par correct ho jaati hai.
          </p>
          <StepList>
            <SI n={1}>Subah 10:00 - 11:00 baje jaayein (Officers fresh hote hain, dopahar mein rush).</SI>
            <SI n={2}>Direct Loan Officer ya Agriculture desk se miliye.</SI>
            <SI n={3}>Naam spelling triple-check karein: Aadhaar = Bank Passbook = Land Record.</SI>
            <SI n={4}>Acknowledgement receipt with reference number counter se collect karein.</SI>
            <SI n={5}>7-10 din baad follow-up karein (call ya visit dono chalega).</SI>
          </StepList>

          <h3 className="font-black text-[var(--color-text)] text-base mb-3 mt-6">Online Portal</h3>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Jab branch door ho ya timing na mile, online rasta bhi hai — bas ye jaan lo ki kaunsa portal kis kaam ka hai. <strong>JanSamarth</strong> (jansamarth.in) government ka single-window loan portal hai: eligibility check karo, apni pasand ka bank chuno, application digitally us bank tak pahunch jaati hai. <strong>Kisan Rin Portal</strong> (fasalrin.gov.in) aur <strong>MyScheme</strong> (myscheme.gov.in) par bhi KCC ke liye apply karne ka rasta hai. PM Kisan beneficiaries ke liye pmkisan.gov.in par pre-filled option available hai jo data entry errors kam karta hai. Aur CSC centre par operator form bhar kar bhi apply kar sakta hai. West Bengal ke liye koi alag state KCC portal nahi hai — wahi JanSamarth / bank / CSC wala rasta chalta hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Cooperative bank ya Gramin Bank se lena ho toh eKCC portal wala rasta bhi chal raha hai — December 2025 se is raaste se 3 lakh se zyada KCC applications onboard ho chuki hain (Financial Express, 20 September 2026). Aadhaar authentication aur land-record validation usi portal par hoti hai; sanction aur disbursal phir bhi aapke bank se hi hota hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ek purani galatfehmi se bachein: kuch purane guides abhi bhi kehte hain ki online apply nahi hota, ya ₹1.6 lakh se upar collateral lagta hai. Dono baatein purani ho chuki hain — collateral-free limit 1 January 2025 se ₹2 lakh hai, aur upar wale portals se apply ho jaata hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Warning:</strong> Cooperative banks aur RRBs ka online portal aksar functional nahi hota. SBI, PNB, BOB better digital infra rakhte hain. Error aaye toh branch hi reliable option hai.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/kisan-credit-card-online-application-process.webp"
            alt="Kisan credit card online application process flowchart, step by step guide"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            KCC Online Application Process. Step by Step Guide
          </p>
        </div>

        <section className="mb-8">
          <SH>Top 5 Rejection Reasons Aur Unka Fix</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Yeh 5 reasons sabse zyada common hain jo bank counter par dekhe jaate hain.
          </p>
          <div className="space-y-4 mb-4">
            <div className="p-4 border-l-4 border-red-400 bg-red-50/30 dark:bg-red-900/10 rounded-r-lg">
              <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-1">#1 Name Mismatch</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">Aadhaar full name. Bank initials. System exact match chahta hai.</p>
              <p className="text-xs text-green-700 dark:text-green-400 font-semibold">Fix → Bank mein naam update karwao Aadhaar copy ke saath. 7-10 din. Phir apply karo.</p>
            </div>
            <div className="p-4 border-l-4 border-red-400 bg-red-50/30 dark:bg-red-900/10 rounded-r-lg">
              <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-1">#2 Land Record Not Digitized</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">Khasra portal par nahi milta. Bihar/Jharkhand mein bahut common.</p>
              <p className="text-xs text-green-700 dark:text-green-400 font-semibold">Fix → Patwari se updated Khatauni lo. Digital signature wali copy.</p>
            </div>
            <div className="p-4 border-l-4 border-red-400 bg-red-50/30 dark:bg-red-900/10 rounded-r-lg">
              <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-1">#3 Aadhaar-Bank Link Missing</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">NPCI seeding incomplete. Account active par DBT-enabled nahi.</p>
              <p className="text-xs text-green-700 dark:text-green-400 font-semibold">Fix → "Aadhaar NPCI seeding form" bharo branch mein. Confirmation letter maango.</p>
            </div>
            <div className="p-4 border-l-4 border-red-400 bg-red-50/30 dark:bg-red-900/10 rounded-r-lg">
              <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-1">#4 Past Default / Low CIBIL</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">Purana loan default. System auto-flag.</p>
              <p className="text-xs text-green-700 dark:text-green-400 font-semibold">Fix → Old lender se no-dues certificate. Manager ko explain. Manual override possible.</p>
            </div>
            <div className="p-4 border-l-4 border-red-400 bg-red-50/30 dark:bg-red-900/10 rounded-r-lg">
              <p className="font-bold text-red-800 dark:text-red-300 text-sm mb-1">#5 Incomplete Tenant Docs</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">Lease expired. Notarized nahi. Landowner unreachable.</p>
              <p className="text-xs text-green-700 dark:text-green-400 font-semibold">Fix → Fresh registered lease deed. Ya Gram Pradhan certificate as alternative.</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SH>KCC Mil Gaya. Ab Kya?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Approval end nahi, beginning hai. 4% rate maintain rakhna hai toh discipline chahiye:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <p className="font-black text-green-800 dark:text-green-300 text-sm mb-1">Due Date Se Pehle Repay</p>
              <p className="text-xs text-[var(--color-text-muted)]">Ek din late = subvention gone. Calendar reminder set karo.</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
              <p className="font-black text-blue-800 dark:text-blue-300 text-sm mb-1">Sirf Kheti Ke Kharche</p>
              <p className="text-xs text-[var(--color-text-muted)]">Personal use = violation. Audit mein pakde gaye toh facility cancel.</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
              <p className="font-black text-amber-800 dark:text-amber-300 text-sm mb-1">Annual Review Mat Miss Karo</p>
              <p className="text-xs text-[var(--color-text-muted)]">Har saal bank review karta hai. Miss kiya = limit freeze.</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl">
              <p className="font-black text-purple-800 dark:text-purple-300 text-sm mb-1">Receipts Save Rakho</p>
              <p className="text-xs text-[var(--color-text-muted)]">Purchase bills, payment proofs. Insurance claim mein chahiye.</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Real Questions From Bank Counters
          </h2>
          <FAQBlock faqs={FAQS_DATA} caption="Kisan Credit Card FAQ 2026. Ground-Level Verified Answers" />
        </section>

        <div className="my-8 p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-400 dark:border-green-700 rounded-2xl">
          <h3 className="font-black text-green-800 dark:text-green-300 text-lg mb-3">Timing Hi Sab Kuch Hai: May-June Ya Agla Season</h3>
          <p className="text-sm text-green-800 dark:text-green-300 leading-relaxed mb-3">
            Kharif ki bijai June-July mein hoti hai, aur naye applicants ki full verification mein 15-20 din tak
            nikal sakte hain. Upar se document reject hua toh cycle dobara. Isliye May-June wali window chook
            gaye toh paisa bijai ke baad aayega, jab uska sabse zyada matlab tha. Neeche ka order isi wajah se hai:
          </p>
          <ol className="space-y-2 text-sm text-green-800 dark:text-green-300 list-decimal list-inside">
            <li>Documents ready karo (checklist upar hai)</li>
            <li>Naam matching confirm karo teeno jagah</li>
            <li>Branch jaao subah 10-11 baje</li>
            <li>Receipt + reference number lo</li>
            <li>7-10 din baad follow-up</li>
          </ol>
        </div>

        <section className="mb-8">
          <SH>Sources</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Is guide ki har jaankari neeche diye gaye sarkari sources se parakh kar hi likhi gayi hai:
          </p>
          <ul className="text-sm text-[var(--color-text-muted)] space-y-2 mb-2 list-disc pl-5">
            <li>
              RBI circular — Modified Interest Subvention Scheme, FY 2025-26: operative limit ₹3 lakh, 7% lending rate, 1.50% subvention, 3% prompt-repayment incentive, ₹2 lakh allied-only sub-limit. Reserve Bank of India, 13 January 2026.{' '}
              <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270&Mode=0" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">rbi.org.in (RBI/2025-26/193)</a>
            </li>
            <li>
              KCC backgrounder — Budget 2025-26 me ₹5 lakh limit ka ailaan, collateral-free ₹2 lakh, 7.72 crore+ active KCCs, 457 banks onboarded (37 commercial, 46 RRB, 374 co-operative), 1,998.7 lakh+ applications processed. PIB backgrounder, Ministry of Agriculture &amp; Farmers Welfare, 11 March 2026.{' '}
              <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238004" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">pib.gov.in (PRID 2238004)</a>
            </li>
            <li>
              Lok Sabha jawab — 31 March 2026 tak 7.28 crore operative KCC khaate, ₹10.08 lakh crore bakaya (RBI aur NABARD ke aankde). Ministry of Finance, Unstarred Question No. 2302, 3 August 2026 (sansad.in).
            </li>
            <li>
              Kisan Credit Card Directions, 2026 — revised framework, 1 January 2027 se laagu; 6-year composite tenure, standardised crop seasons, Flexi-KCC allied activities par, renewal sirf byaj bharne par nahi, aur KCC khaatedaaron ke liye digital access (UPI, debit card, mobile banking, NEFT, RTGS, CBDC) zaroori. Reserve Bank of India, 19 June 2026 — teen alag circulars: commercial banks (RBI/FIDD/2026-27/402), regional rural banks (/404), rural co-operative banks (/405).{' '}
              <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">rbi.org.in</a>
            </li>
            <li>
              Interest subvention scheme ki official details. Ministry of Agriculture &amp; Farmers Welfare.{' '}
              <a href="https://www.agriwelfare.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">agriwelfare.gov.in</a>
            </li>
            <li>
              Animal Husbandry / Fisheries KCC details. Department of Animal Husbandry &amp; Dairying.{' '}
              <a href="https://dahd.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">dahd.gov.in</a>
            </li>
            <li>
              JanSamarth — government single-window loan portal.{' '}
              <a href="https://www.jansamarth.in" target="_blank" rel="noopener noreferrer" className="text-green-700 dark:text-green-400 underline">jansamarth.in</a>
            </li>
          </ul>
          <p className="text-xs text-[var(--color-text-muted)] italic">
            Ye saare source {fmtDate(MODIFIED)} ko ek baar phir khol kar jaanche gaye the.
          </p>
        </section>

        <GovLink
          href="https://pmkisan.gov.in"
          label="PM Kisan Portal — Beneficiary Verification"
          guide="Apna Status Check Karo"
          guideHref="/articles/PmKisanMasterGuide2026"
          portalName="pmkisan.gov.in"
        />

        <CalcBanner
          icon=""
          title="Apni EMI Calculate Karo"
          desc="KCC loan ki monthly payment aur total interest jaano, 4% effective rate par"
          primaryCta={{ href: '/calculator/kcc-loan-emi', label: 'EMI Calculator →' }}
          secondaryCta={{ href: '/calculator', label: 'Sab Utilities Dekho' }}
        />

        <section className="my-10">
          <h3 className="text-lg font-black text-[var(--color-text)] mb-4">Related Articles. Yeh Bhi Padho</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_CARDS.map((card) => (
              <Link
                key={card.slug}
                href={`/articles/${card.slug}`}
                className="group block p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg hover:border-green-500 transition-all duration-300"
              >
                <div className="text-2xl mb-2">{card.emoji}</div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-green-600 transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                  {card.desc}
                </p>
                <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                  Read More <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <AuthorBox modified={MODIFIED} bioKey="KisanCreditCardOnlineApply2026" />
        <BottomNav extraLinks={[
          { href: '/articles/KisanRinKahaSeLe2026', l: 'Kisan Loan Guide' },
          { href: '/articles/PmKisanMasterGuide2026', l: 'Master Guide' },
          { href: '/calculator/kcc-loan-emi', l: 'EMI Calculator' },
        ]} />
        <Disclaimer k="KisanCreditCardOnlineApply2026" />
      </div>
    </>
  );
}
