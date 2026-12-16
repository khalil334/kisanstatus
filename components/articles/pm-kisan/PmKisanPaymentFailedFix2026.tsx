import Link from 'next/link';
import Image from 'next/image';
import { SI, StepList, IB, DB, SH, GovLink, AuthorBox, BottomNav, Disclaimer, CalcBanner, FAQBlock, fmtDate } from '@/components/ArticleShared';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME } from '@/lib/site-config';

const PUBLISHED = '2026-07-06T00:28:21+05:30';
const MODIFIED = '2026-12-16T12:00:00+05:30';

const RELATED_CARDS = [
  {
    slug: 'PmKisanEkycOnline2026',
    title: 'eKYC Karne Ka Poora Tarika',
    desc: 'Payment fail hone ka ek bada karan eKYC pending hona bhi ho sakta hai.',
  },
  {
    slug: 'PmKisanRejectedStatusReApplyGuide',
    title: 'Rejected Ho Gaya. Dobara Kaise Apply Karein',
    desc: 'Application reject hone ki wajah pehchaan kar phir se apply karne ka rasta.',
  },
  {
    slug: 'PmKisanStateNodalOfficerList',
    title: 'Apne State Ke Nodal Officer Se Baat Karein',
    desc: 'Portal par kuch na ho raha ho to state nodal officer hi aakhri sahara hai.',
  },
];

const FAQS_DATA = [
  {
    q: 'Status mein approved dikh raha hai par paisa nahi aaya, kya hua?',
    a: 'Approved ka matlab sirf itna hai ki government ne aapka naam clear kar diya aur paisa release kar diya. Aage ka kaam bank ka hai. Zyadatar cases mein Aadhaar NPCI seeding missing hoti hai. Branch jao, "DBT seeding" karwao, 3-7 din wait karo.',
  },
  {
    q: 'Status me sab theek hai par kist ruki hui hai — kya physical verification ki wajah se?',
    a: 'Ho sakta hai. Portal par likha hai ki shak wale cases ka benefit physical verification poori hone tak roka ja raha hai, jaise 01-02-2019 ke baad zameen khareedi ho ya parivar ke ek se zyada sadasya fayda le rahe hon. Ye bank ki galti nahi hai, isliye seeding ya IFSC theek karne se nahi khulega. Know Your Status se apna record dekhiye aur portal par bataye gaye Kisan eMitra se sampark kijiye.',
  },
  {
    q: 'Kitne din mein payment fix hoti hai bank jaane ke baad?',
    a: 'Seeding jaisi chhoti cheez 3-7 din mein ho jaati hai. NPCI remapping ya name correction mein 10-15 din lag sakte hain. 20 din se zyada ho jaye toh PM Kisan helpline 155261 par call karein.',
  },
  {
    q: 'IFSC code galat daal diya, ab pm kisan bank account change online kaise karein?',
    a: 'Portal khol kar "Farmers Corner" mein "Edit Bank Details" wale option se sahi IFSC daal do. Agar OTP purane number par nahi aa raha, toh CSC waale bhai se correction karwa lo. Bank merger hua hai toh cheque book se naya IFSC milaa kar check karein.',
  },
  {
    q: 'Account dormant ho gaya hai. Kya paisa aayega?',
    a: 'Nahi, jab tak account reactivate nahi karwate. Bank mein jaakar "KYC Update" form bharein aur ₹100-₹500 ka chhota deposit karein. Account active hote hi DBT payments aana shuru ho jaayengi.',
  },
  {
    q: 'Joint account mein payment fail ho rahi hai. Kyun?',
    a: 'Paisa Aadhaar se seeded account mein jata hai, is liye apne naam ka savings account sabse saaf rasta hai. Joint ya current account par seeding atke to branch se poochho ki DBT mapping kis account par active hai; zaroorat pade to apne naam ka savings account khulwa kar usi par seeding karwao.',
  },
];

export default function PmKisanPaymentFailedFix2026({ article }: { article: ArticleMeta }) {
  return (
    <>
      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">Payment Fix Guide</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Payment Troubleshooting</span>

          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            PM Kisan Payment Failed 2026: 7 Reasons & Quick Fix
          </h1>

          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>Updated: {fmtDate(MODIFIED)}</span>
            <span>14 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl py-8">

        <div className="my-6 p-5 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-xl">
          <p className="text-sm md:text-base text-blue-900 dark:text-blue-100 leading-relaxed font-medium">
            <strong>Bina Ghuma Phira Ke:</strong> PM Kisan payment failed hone ka sabse bada karan <strong>Aadhaar NPCI seeding</strong> ka na hona, galat IFSC code, ya dormant bank account hai. Paisa gaya nahi hai, bas bank tak pahunchne se pehle atak gaya hai. Apni branch jaakar "DBT Seeding" karwayein ya portal par bank details correct karein. Eligible period ki pending rakam correction ke baad agli payment cycle mein aa sakti hai — lekin pehle wajah theek karna zaroori hai.
          </p>
        </div>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src={article.ogImage || '/images/articles/pm-kisan-payment-failed-fix-2026/payment-failed-hero.webp'}
            alt="PM Kisan payment failed fix guide 2026, bank rejection reasons and solutions"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '420px', objectPosition: 'center' }}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Payment Failed ≠ Paisa Gaya. Problem Fix Karo, Arrears Milenge.
          </p>
        </div>

        <div className="my-6 p-5 bg-red-50 dark:bg-red-900/20 border-2 border-red-400 dark:border-red-700 border-l-[6px] rounded-xl">
          <h2 className="text-base font-black text-red-800 dark:text-red-300 mb-2">Pehle Ye Baat Dimag Mein Baitha Lo</h2>
          <p className="text-sm text-red-900 dark:text-red-200 leading-relaxed mb-2">
            "Payment Failed" ya "Payment Not Credited" likha dekh ke ghabrane ki bilkul zaroorat nahi hai. Paisa gaya nahi hai kahin, government ne toh release kar diya tha, bas bank tak pahunchne se pehle kahin technical ya procedural wajah se atak gaya.
          </p>
          <p className="text-sm text-red-900 dark:text-red-200 leading-relaxed">
            Jis din bhi problem fix hogi, pending kistein (arrears) ek saath ya alag-alag transactions mein aapke account mein aa jaayengi. Neeche har wajah alag se samjhayi hai, apni waali dhundh lo aur usi wajah par kaam shuru karo.
          </p>
        </div>

        <div className="my-6 p-5 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-xl">
          <h2 className="text-base font-black text-amber-900 dark:text-amber-200 mb-2">December 2026 mein pehle ye teen cheezein dekho</h2>
          <p className="text-sm text-amber-900 dark:text-amber-100 leading-relaxed mb-3">
            24vi kist 30 October 2026 ko ja chuki hai aur 25vi kist ki official date 16 December 2026 tak announce nahi hui. Is liye abhi bank ke chakkar se pehle pmkisan.gov.in par Know Your Status khol kar teen linein padh lo — eKYC, Land Seeding aur Aadhaar Bank Account Seeding. Teeno par Yes hai to purani failed payment ki wajah neeche wale bank reasons mein hogi. Ek par bhi No hai, to pehle wahi theek hoga; bina uske agli kist bhi atak sakti hai. Registration number aur OTP sirf official site par dalna hai, yahan ya kisi WhatsApp number par kabhi nahi.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="https://pmkisan.gov.in/BeneficiaryStatus_New.aspx" target="_blank" rel="noopener noreferrer" className="text-xs px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg font-bold">Know Your Status ↗</a>
            <a href="https://pmkisan.gov.in/KnowAboutEKYC.aspx" target="_blank" rel="noopener noreferrer" className="text-xs px-4 py-2 border border-[var(--color-primary)] text-[var(--color-primary)] rounded-lg font-bold">eKYC ka official tarika ↗</a>
            <a href="https://pmkisan.gov.in/BeneficiaryList.aspx" target="_blank" rel="noopener noreferrer" className="text-xs px-4 py-2 border border-[var(--color-border)] rounded-lg font-bold">Beneficiary List ↗</a>
          </div>
        </div>

        <section className="mb-8">
          <SH>PM Kisan Payment Not Credited Kyun Hoti Hai?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Portal khola, "Approved" bhi likha hai, lekin bank khaali. Ye situation har kist mein hazaron logon ke saath hoti hai. Wajah almost hamesha ek hi hoti hai. Bank account DBT (Direct Benefit Transfer) system se sahi tarike se juda nahi hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Sarkar PFMS (Public Financial Management System) ke zariye paisa bhejti hai. PFMS ko teen cheezein bilkul 100% sahi chahiye, valid bank account number, sahi IFSC code, aur Aadhaar link (NPCI seeding). Ek bhi cheez galat hui nahi ki transaction wahin ruk jaata hai, aur status mein "failed" ya "rejected" jaisa message aa jaata hai. Waise ye seeding wali dikkat sirf PM Kisan ki nahi hai —{' '}
            <Link href="/yojana/fasal-bima-claim-status-check" className="underline font-bold">fasal bima ka claim</Link>{' '}
            bhi isi wajah se atakta hai, kyunki wahan bhi paisa DBT se hi aata hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Ek kaam ki baat, jab portal par kuch samajh na aaye, toh seedha PFMS par dekhna sabse bharosemand tarika hai ki paisa bank tak pahuncha ya nahi. Iska tarika aage detail mein diya hai.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-payment-failed-fix-2026/failure-reasons-infographic.webp"
            alt="PM Kisan payment failure 7 reasons infographic, visual diagnosis chart"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            7 Common Reasons. Apni Problem Identify Karo
          </p>
        </div>

        <section className="mb-8">
          <SH>Status Message Padh Kar Wajah Kaise Pehchane</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Beneficiary Status page par jo exact wording likhi hoti hai, usi se aadha kaam ho jaata hai pata karne mein ki galti kahan hai. Neeche common messages aur unka seedha matlab diya hai.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-[var(--color-border)] rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[var(--color-bg-alt)]">
                  <th className="text-left p-3 font-black text-[var(--color-text)]">Status Par Likha Message</th>
                  <th className="text-left p-3 font-black text-[var(--color-text)]">Iska Seedha Matlab</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['FTO Generated', 'Order bank ko chala gaya, paisa abhi credit nahi hua (2-3 din lagenge)'],
                  ['Rejected by Bank / Payment Failure', 'Bank ne transaction wapas kar diya, seeding ya account problem'],
                  ['Account Does Not Exist', 'Account number galat hai ya account band ho chuka hai'],
                  ['Invalid Aadhaar Mapping', 'NPCI seeding nahi hui ya kisi aur account se pehle se mapped hai'],
                  ['Name Mismatch', 'Aadhaar, bank aur portal ka naam exact match nahi kar raha'],
                ].map(([msg, meaning], i) => (
                  <tr key={msg} className={i % 2 === 0 ? 'bg-[var(--color-card)]' : 'bg-[var(--color-bg-alt)]'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">{msg}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] text-xs">
            Exact wording thoda alag bhi ho sakta hai portal update ke hisaab se, par matlab yahi rehta hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Reason #1: Aadhaar Seeding Nahi Hui (Sabse Aam Wajah)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Sabse zyada cases isi wajah se atakte hain. Yaad rakhna. Aadhaar link hona aur Aadhaar seed hona do alag cheezein hain. Bahut se kisan bhai yehi confuse ho jaate hain.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            "Link" ka matlab bas itna hai ki UIDAI ke database mein connection ban gaya. Lekin "Seeding" — wo hoti hai NPCI (National Payments Corporation of India) ke mapper mein, jahan aapka Aadhaar us particular bank account se pakka jud jaata hai payment ke liye. Bank waale kabhi kabhi bol dete hain "ho gaya link" par asal mein DBT seeding nahi karte. Isliye jab branch jao, saaf-saaf bolo, <strong>"DBT ke liye Aadhaar NPCI seeding karni hai."</strong>
          </p>
          <StepList>
            <SI n={1}>Passbook aur Aadhaar card (original) lekar apni branch jao.</SI>
            <SI n={2}>Counter par bolo: <strong>"DBT ke liye Aadhaar seeding karni hai."</strong></SI>
            <SI n={3}>Form milega, bharo aur submit kar do.</SI>
            <SI n={4}>Acknowledgement receipt leke aana, proof ke kaam aayega.</SI>
            <SI n={5}>3-7 din mein seeding ho jaati hai generally.</SI>
          </StepList>
          <IB>
            <strong>Experience Se Sikha:</strong> SBI, PNB aur BOB jaise kuch banks net banking ya mobile app se bhi seeding allow kar dete hain. Branch jaane se pehle app check kar lena, waqt bach jaayega. NPCI ki website (<strong>npci.org.in</strong>) par bhi "Aadhaar Seeding Status" check karne ka option hota hai.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Reason #2: Galat IFSC Code (Bank Merger Ka Chakkar)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            IFSC mein ek digit bhi idhar-udhar ho jaaye to paisa wrong branch chala jaata hai ya bounce ho jaata hai. Registration ke time jaldi mein galat number daal diya jaana bahut common hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Bank mergers</strong> ne is problem ko aur badha diya hai. Jab Punjab National Bank, Oriental Bank aur United Bank merge hue, ya SBI ne associate banks ko milaya, toh purane IFSC codes invalid ho gaye. Agar aapka bank recent merger mein tha, purana code ab kaam nahi karega.
          </p>
          <StepList>
            <SI n={1}>Apni passbook ya cheque book se bilkul naya IFSC nikaal lo.</SI>
            <SI n={2}>pmkisan.gov.in par jaao, "Farmers Corner" mein "Edit Bank Details" dhundo.</SI>
            <SI n={3}>Sahi IFSC daalo, OTP se verify karo, aur save kar do.</SI>
            <SI n={4}>Agar online mushkil lage (OTP nahi aa raha), toh CSC jaake operator se correction karwa lo.</SI>
          </StepList>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-payment-failed-fix-2026/bank-visit-checklist.webp"
            alt="Bank visit checklist for PM Kisan payment fix, documents and steps visual guide"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Bank Jaane Se Pehle Yeh Documents Ready Rakho
          </p>
        </div>

        <section className="mb-8">
          <SH>Reason #3: Dormant Ho Chuka Account</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            RBI ke rules ke mutabik, agar kisi savings account mein pichhle 12 mahine se koi customer-induced transaction (jama ya nikasi) nahi hui, bank use "Dormant" (Nishkriya) kar deta hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Dormant account mein DBT credit hota hi nahi. Paisa usi din waapas PFMS ke paas chala jaata hai aur status "Rejected" dikhata hai. Aisa un logon ke saath zyada hota hai jo ye account sirf PM Kisan ke liye rakhte hain aur baaki koi lena-dena nahi karte.
          </p>
          <StepList>
            <SI n={1}>Branch mein "KYC Update / Account Reactivation" form maango.</SI>
            <SI n={2}>Aadhaar card ki copy aur ek passport size photo saath le jaana.</SI>
            <SI n={3}>Counter par chhota sa deposit (jaise ₹100 ya ₹500) daal do. Account usi din active ho jaata hai.</SI>
            <SI n={4}>Yahi trip mein Aadhaar DBT seeding bhi karwa lo, taake dobara na aana pade.</SI>
          </StepList>
        </section>

        <section className="mb-8">
          <SH>Reason #4: Joint, Current Ya Business Account</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Scheme ka niyam saaf hai. Sirf <strong>Individual Savings Account</strong> mein paisa jaata hai. Joint account (chahe "Former or Survivor" hi kyun na ho), Current account, ya Business account, koi bhi is scheme mein accept nahi hota.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Kai kisan anjaane mein joint account de dete hain registration ke waqt. Fix karne ke liye naya individual account kholna padega, zero balance waala Jan Dhan account bhi chal jaayega. Fir portal par naye details daalo aur seeding karwao.
          </p>
          <DB>
            <strong>Zaroori Note:</strong> Naya account khulwane ke agle hi pal portal update mat karo. 24-48 ghante wait karo, tab tak NPCI mapper mein entry set ho jaati hai, warna phir se fail ho sakta hai.
          </DB>
        </section>

        <section className="mb-8">
          <SH>Reason #5: Naam Mein Farak (Name Mismatch)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Portal par likha "RAMESH KUMAR", bank record mein "RAMESH KUAMR" bas itni si spelling ki galti aur payment reject ho jaati hai. PFMS ka name-matching system bahut strict hai, kabhi kabhi father ke naam mein farak bhi problem kar deta hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Teeno jagah. Aadhaar, bank, aur portal, naam bilkul same hona chahiye, ek letter bhi idhar-udhar nahi.
          </p>
          <StepList>
            <SI n={1}>Teeno documents nikaal ke letter-by-letter compare karo.</SI>
            <SI n={2}>Portal mein galti hai to "Farmers Corner" se Name Correction karo.</SI>
            <SI n={3}>Bank mein galti hai to branch jaake correction form bharo (Aadhaar copy lagakar).</SI>
            <SI n={4}>Agar bank wala mana kare, toh ek chhota sa "Name Correction Affidavit" ₹100 ke stamp paper par banwa kar le jao, wo maan jaayenge.</SI>
          </StepList>
        </section>

        <section className="mb-8">
          <SH>Reason #6 Aur #7: Chhoti Cheezein Jo Nazarandaz Ho Jaati Hain</SH>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
              <p className="font-black text-amber-800 dark:text-amber-300 text-sm mb-2">Account Number Galat Daala Gaya</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-3">
                Registration ke waqt ek digit chhut gaya ya extra aa gayi. Passbook se number match kar lo, phir portal se edit kar do ya CSC ki madad le lo.
              </p>
              <p className="text-xs text-green-700 dark:text-green-400 font-bold">Fix: Edit Bank Details mein sahi number daalo</p>
            </div>
            <div className="p-5 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl">
              <p className="font-black text-purple-800 dark:text-purple-300 text-sm mb-2">PFMS Server Ki Dikkat</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-3">
                Kist release wale din server par load zyada ho jaata hai kabhi kabhi, transaction beech mein atak jaata hai. Ye khud hi 2-3 din mein theek ho jaata hai.
              </p>
              <p className="text-xs text-green-700 dark:text-green-400 font-bold">Fix: 3 din ruko, phir dobara status check karo</p>
            </div>
          </div>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pm-kisan-payment-failed-fix-2026/payment-success-after-fix.webp"
            alt="PM Kisan payment success after bank fix, credited amount in bank account"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Problem Fix Ke Baad. Paisa Aur Arrears Dono Milte Hain
          </p>
        </div>

        <section className="mb-8">
          <SH>Ab Kya Karna Hai. Step-by-Step Action Plan</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Samajh nahi aa raha kahan se shuru karein? Ye tarika follow karo. Zyadatar log pehle teen steps mein hi solve kar lete hain.
          </p>
          <StepList>
            <SI n={1}>Pehle status check karo, pmkisan.gov.in par Beneficiary Status mein exact error dekho.</SI>
            <SI n={2}>Bank jaao, seeding, account active status, aur IFSC teeno ek hi visit mein check karwao.</SI>
            <SI n={3}>Portal par bhi verify kar lo — naam, Aadhaar, bank details sab dobara padh lo.</SI>
            <SI n={4}>3-7 din intezaar karo, seeding ko time lagta hai process hone mein.</SI>
            <SI n={5}>Fir se status check karo, abhi bhi fail hai to 155261 par call ya email karo. Kaunsi problem helpline par hal hoti hai aur kaunsi CSC/tehsil/bank par, iska poora naksha <Link href="/yojana/pm-kisan-helpline-155261" className="underline font-bold">helpline complaint guide</Link> me hai.</SI>
            <SI n={6}>Kuch na bane to CSC jaake written grievance darj karwa do.</SI>
          </StepList>
        </section>

        <section className="mb-8">
          <SH>Advanced Tip: PFMS Par Direct Payment Status Kaise Check Karein</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Agar PM Kisan portal par status clear nahi dikh raha, toh aap seedha <strong>PFMS (Public Financial Management System)</strong> ki website par check kar sakte hain. Yeh sabse reliable tarika hai ye jaanne ka ki paisa bank tak pahuncha ya nahi.
          </p>
          <StepList>
            <SI n={1}>pfms.nic.in website par jao aur "Know Your Payments" par click karo.</SI>
            <SI n={2}>Apna Bank Name select karo aur apna Bank Account Number dalo.</SI>
            <SI n={3}>Captcha code dalo aur "Search" karo.</SI>
            <SI n={4}>Yahan aapko dikhega ki kya koi transaction aapke account ke liye pending hai ya fail hua hai.</SI>
          </StepList>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            <strong>Side Note:</strong> PFMS par sirf wo transactions dikhte hain jo government ne already bhej diye hain. Agar yahan bhi kuch nahi dikhta, matlab government ne abhi FTO generate hi nahi kiya hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Ruki Hui Kistein. Milengi Ya Nahi?</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Aksar mil jaati hain, par ye har case mein pakka waada nahi hai. Agar aap us period mein eligible the aur rukawat sirf eKYC, seeding ya bank detail ki thi, to correction ke baad pending rakam agli cycle mein bheji ja sakti hai. Agar naam exclusion ya physical verification mein atka hai, to pehle woh case clear hoga.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Maan lo teen kistein fail hui thi. Toh fix hone ke baad teeno ka paisa ek saath aa sakta hai, ya kabhi kabhi alag-alag transaction mein bhi aata hai. Agar ek kist aayi aur baaki nahi aayi, ghabrao mat, kuch din aur ruk jaao.
          </p>
        </section>

        <section className="mb-8">
          <SH>Benefit Roka Gaya Ho To: Physical Verification Wala Mamla</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Upar wali wajahen bank se judti hain. Ek wajah aisi bhi hai jo bank se nahi, scheme se judti hai. pmkisan.gov.in ke homepage par ek note likha hai: shak wale cases ka benefit tab tak roka ja raha hai jab tak physical verification poori na ho jaye. Matlab paisa bank tak pahuncha hi nahi, use scheme ne pehle hi rok diya.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Aise cases me do baatein dekhi ja rahi hain. Pehli, 01-02-2019 ke baad zameen khareedi gayi ho. Doosri, ek hi parivar ke ek se zyada sadasya fayda le rahe hon, jaise pati aur patni dono. Portal par likha hai ki aise kisano ko Know Your Status se apna record dekhna chahiye aur Kisan eMitra se sampark karna chahiye.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ise pehchanne ka tareeka ye hai: agar status me koi bank error nahi dikh raha, eKYC aur seeding bhi theek hai, phir bhi kist nahi aayi, to yehi wajah ho sakti hai. Iska fix bank jaakar nahi hoga, kyunki bank ke paas rokne ya chhodne ka faisla nahi hai. Verification poori hone ke baad hi benefit dobara shuru hoga, aur ruki hui rakam tab milegi jab case clear hoga.
          </p>
          <IB>
            <strong>Bank failure se fark:</strong> Payment failed me paisa bank ne wapas kiya hota hai, seeding ya account theek karte hi agli cycle me aa jaata hai. Yahan paisa bheja hi nahi gaya, isliye bank jaane se kuch nahi hoga — verification ka intezaar karna padega.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Passbook Mein Arrears Kaise Dikhte Hain. Pehchanna Seekho</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Problem fix hone ke baad jab atki hui rakam aati hai, toh passbook entry dekh kar log phir confuse ho jaate hain. Do baatein yaad rakho. Pehli, arrears ki entry bhi wahi “PMKISAN” ya DBT credit ke naam se aati hai, koi alag label nahi hota. Doosri, do kist ek saath aayi toh kabhi ₹4,000 ki ek entry dikhegi, kabhi ₹2,000 ki do alag entries alag tarikhon par. Dono normal hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            Ek galti se bachna. SMS ka intezaar mat karo. Bahut baar paisa aa jaata hai aur SMS aata hi nahi. Wajah? Bank ka SMS alert band hai ya number purana hai. Mahine mein ek baar passbook update karwa lo ya bank ke app mein statement dekh lo. Jinke paas smartphone nahi, wo missed-call banking (har bank ka apna number, passbook par likha hota hai) se balance jaan sakte hain.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Aur haan, gaon mein koi kahe ki “arrears nikalwane ke liye form bharna padta hai aur uski fees lagti hai”, toh saaf mana kar do. Atki rakam apne aap release hoti hai, iske liye na koi alag application hai, na koi charge. Jo aisa bole wo aapki jeb ka raasta dhundh raha hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Grievance Darj Karne Ka Sahi Tarika (Jab Kuch Na Bane)</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Agar bank aur CSC dono se kaam nahi ban raha, toh likhit shikayat (written complaint) sabse zyada kaam aati hai. Phone par baat karne se record nahi banta.
          </p>
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-[var(--color-border)] mb-4">
            <p className="text-xs font-mono text-[var(--color-text-muted)] mb-2">
              <strong>Email Format:</strong><br/>
              Shikayat portal ke Help Desk ya helpline 155261 par darj karo. Format kuch aisa rakho:<br/>
              Subject: Payment Failed Complaint - Registration No: [Aapka Number]<br/><br/>
              Respected Sir/Madam,<br/>
              Mera naam [Aapka Naam] hai. Mera PM Kisan Registration Number [Number] hai. Meri pichli kist "Rejected by Bank" dikh rahi hai. Maine apni branch mein jaakar Aadhaar seeding aur account activation karwa liya hai. Kripya meri pending kist release karne ki kripa karein.<br/>
              Mobile: [Aapka Number]<br/><br/>
              Dhyan do: email ya WhatsApp par Aadhaar number aur OTP kabhi mat bhejo. Registration number hi kaafi hai.
            </p>
          </div>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Iske alawa, aap <strong>CPGRAMS portal</strong> (pgportal.gov.in) par jaakar bhi "Ministry of Agriculture & Farmers Welfare" ke against grievance file kar sakte hain. Iska response 30 din ke andar aana mandatory hota hai.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Payment Fail Hone Par Sabse Common Sawal
          </h2>
          <FAQBlock faqs={FAQS_DATA} variant="inline" caption="PM Kisan Payment Failed FAQ 2026. Ground-Level Answers" />
        </section>

        <div className="my-8 p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-400 dark:border-green-700 rounded-2xl">
          <h3 className="font-black text-green-800 dark:text-green-300 text-lg mb-3">Failed Payment Ka Sabse Chota Rasta</h3>
          <p className="text-sm text-green-800 dark:text-green-300 leading-relaxed mb-3">
            “Payment Failed” ka matlab paisa cancel nahi hua, agli FTO cycle mein dobara try hota hai, isliye fix jitna jaldi hoga, utni jaldi wahi atki rakam aa jaati hai. Zyadatar cases ek hi bank visit mein sulajh jaate hain: Aadhaar seeding aur NPCI mapping dono ek saath confirm karwa lein. Iske liye kisi middleman ko paisa dene ki zaroorat nahi. Na bank iske charge leta hai, na portal.
          </p>
        </div>

        <GovLink
          href="https://pmkisan.gov.in/BeneficiaryStatus.aspx"
          label="PM Kisan Beneficiary Status. Check Payment"
          guide="Abhi Status Dekho"
          guideHref="/articles/PmKisanMasterGuide2026"
          portalName="pmkisan.gov.in"
        />

        <CalcBanner
          title="Kist Ka Poora Hisaab Nikaalo"
          desc="Ab tak kitna mila, kitna baaki. Sab ek jagah calculate karo"
          primaryCta={{ href: '/calculator/installment-tracker', label: 'Tracker Kholo →' }}
          secondaryCta={{ href: '/calculator/pm-kisan-benefit', label: 'Benefit Calculator' }}
        />

        <section className="my-10">
          <h3 className="text-lg font-black text-[var(--color-text)] mb-4">Aage Kaam Aayenge Ye Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_CARDS.map((card) => (
              <Link
                key={card.slug}
                href={`/articles/${card.slug}`}
                className="group block p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg hover:border-green-500 transition-all duration-300"
              >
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

        <AuthorBox modified={MODIFIED} bioKey="PmKisanPaymentFailedFix2026" />

        <BottomNav extraLinks={[
          { href: '/articles/PmKisanEkycOnline2026', l: 'eKYC Guide' },
          { href: '/articles/PmKisanBeneficiaryList2026', l: 'Beneficiary List' },
          { href: '/articles/PmKisan24viKist2026', l: '24vi Kist Status' },
        ]} />
        <Disclaimer k="PmKisanPaymentFailedFix2026" />
      </div>
    </>
  );
}
