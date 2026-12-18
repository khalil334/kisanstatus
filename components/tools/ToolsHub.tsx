'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const MODIFIED = '2026-12-18';

type Answer = 'yes' | 'no' | null;

const QUESTIONS: { id: string; text: string; hint?: string; goodWhen: 'yes' | 'no'; blocker: string }[] = [
  {
    id: 'land',
    text: 'Kya kheti wali zameen ka record aapke ya aapke parivar ke naam par hai?',
    hint: 'Khatauni mein naam hona chahiye. Sirf kiraye par kheti karne se ye shart poori nahi hoti.',
    goodWhen: 'yes',
    blocker: 'Zameen ka record naam par na ho to PM-Kisan ka labh nahi milta. Pehle patwari/tehsil se record theek karwayein.',
  },
  {
    id: 'tax',
    text: 'Kya aap income tax bharte hain?',
    goodWhen: 'no',
    blocker: 'Income tax bharne wale is yojana se bahar rakhe gaye hain.',
  },
  {
    id: 'govt',
    text: 'Kya aap sarkari naukri mein hain, ya mahine ki ₹10,000 ya usse zyada pension milti hai?',
    hint: 'Chhote karmchariyon ke liye kuch chhoot hai, isliye pakka faisla sarkari jaanch mein hi hota hai.',
    goodWhen: 'no',
    blocker: 'Sarkari naukri ya badi pension wale aam taur par is yojana ke dayre se bahar hain.',
  },
  {
    id: 'institution',
    text: 'Kya zameen kisi sanstha, trust ya company ke naam par hai?',
    goodWhen: 'no',
    blocker: 'Sanstha ke naam wali zameen par ye labh nahi milta, ye kisan parivar ke liye hai.',
  },
  {
    id: 'family',
    text: 'Kya aapke parivar mein pehle se koi PM-Kisan ki kist le raha hai?',
    hint: 'Pati, patni aur nabalig bachche ek parivar mane jate hain.',
    goodWhen: 'no',
    blocker: 'Ek parivar ko ek hi labh milta hai. Dusre sadasya ka alag aavedan ruk jayega.',
  },
];

const CHECKLIST = [
  { id: 'ekyc', label: 'eKYC poori hai', note: 'Status mein eKYC ke aage YES dikhna chahiye.', href: '/articles/PmKisanEkycOnline2026', linkText: 'eKYC ka tareeqa' },
  { id: 'npci', label: 'Bank khata Aadhaar se DBT ke liye juda hai', note: 'Ise NPCI seeding kehte hain. Bank branch se hota hai.', href: '/articles/hi/pm-kisan-25vi-kist', linkText: 'Seeding kyun zaroori hai' },
  { id: 'land', label: 'Zameen ka record saaf hai', note: 'Kharid-bikri ya varasat ke baad naam update karwaya ho.', href: '/articles/hi/pm-kisan-25vi-kist', linkText: 'Record wali jaanch' },
  { id: 'mobile', label: 'Registered mobile number chalu hai', note: 'OTP usi par aayega. SIM band hai to pehle recharge karwayein.', href: '/articles/PmKisanEkycOnline2026', linkText: 'Mobile aur OTP' },
  { id: 'account', label: 'Bank khata chalu hai, band nahi pada', note: 'Bahut din se len-den na ho to khata nishkriya ho sakta hai.', href: '/articles/PmKisanBeneficiaryList2026', linkText: 'Naam list mein dekhein' },
];

const OFFICIAL = [
  { title: 'Know Your Status', desc: 'Apni kist, eKYC aur payment history dekhein.', href: 'https://pmkisan.gov.in/BeneficiaryStatus.aspx' },
  { title: 'eKYC', desc: 'OTP se eKYC official portal par karein.', href: 'https://pmkisan.gov.in/eKYC.aspx' },
  { title: 'Beneficiary List', desc: 'Apne gaon ki poori list mein naam milayein.', href: 'https://pmkisan.gov.in/BeneficiaryList.aspx' },
  { title: 'New Registration', desc: 'Naya aavedan sirf official portal par karein.', href: 'https://pmkisan.gov.in/NewFarmerRegistration.aspx' },
];

export default function ToolsHub() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [received, setReceived] = useState(24);
  const [ticked, setTicked] = useState<Record<string, boolean>>({});

  const answered = QUESTIONS.filter((q) => answers[q.id]).length;
  const blockers = QUESTIONS.filter((q) => answers[q.id] && answers[q.id] !== q.goodWhen);
  const doneCount = CHECKLIST.filter((c) => ticked[c.id]).length;
  const progress = Math.round((doneCount / CHECKLIST.length) * 100);
  const totalReceived = useMemo(() => received * 2000, [received]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/30 to-emerald-50/40 py-8 md:py-12">
      <div className="container-site max-w-3xl mx-auto px-4">
        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">Muft upyogi tools · {MODIFIED} ko update</p>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-3">Kisan ke kaam ke tools, bina Aadhaar maange</h1>
          <p className="text-gray-700 leading-relaxed">
            Ye page un chhote sawalon ke liye hai jo kist ke dinon mein sabse zyada poochhe jate hain — main yojana ke layak hoon ya nahi, ab tak kitna paisa aaya, aur ghoshna se pehle kya-kya nipta lena chahiye.
          </p>
          <p className="text-gray-600 leading-relaxed mt-3 text-sm">
            Ek baat pehle saaf kar dun. Yahan koi Aadhaar number, OTP ya bank ki jaankari nahi maangi jati, aur maangni bhi nahi chahiye. Asli kaam — status, eKYC, registration — sirf sarkari portal pmkisan.gov.in par hota hai. Neeche uske seedhe button diye hain.
          </p>
        </header>

        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-sm text-emerald-950 leading-relaxed">
          <strong>18 December 2026 ki sthiti:</strong> 25vi kist ki sarkari tareekh abhi ghoshit nahi hui hai, isliye kisi tareekh ke bharose mat baithiye. Ghoshna se pehle teen cheezein nipta lena hi asal kaam hai — eKYC poori ho, zameen ka record naam se mila ho, aur bank khata Aadhaar se DBT ke liye juda (NPCI seeding) ho. In teeno mein se ek bhi atka ho to kist ruk sakti hai, tareekh aa jaane ke baad bhi.
          <span className="block mt-2">
            Kahan atka hai, ye samajhne ke liye{' '}
            <Link href="/articles/hi/status-check-mobile-se" className="font-bold underline">mobile se status check</Link>
            {' '}aur FTO wala message aaya ho to{' '}
            <Link href="/articles/pm-kisan-fto-generated-ka-matlab-kya-hai" className="font-bold underline">FTO ka matlab</Link>
            {' '}padh lein. Dono guide bina kuch daale padhi ja sakti hain.
          </span>
        </div>

        <div className="mb-6 p-4 bg-amber-50 border border-amber-300 rounded-2xl text-sm text-amber-900 leading-relaxed">
          <strong>Savdhaan:</strong> jo website aapse Aadhaar ya OTP maange aur sarkari na ho, wahan ruk jaiye. OTP kisi ko mat bataiye — na phone par, na kisi form mein. Yahan ke tools sirf hisaab aur jaanch ke liye hain, inmein aapki koi niji jaankari nahi jati.
        </div>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7 mb-6" aria-labelledby="eligibility">
          <h2 id="eligibility" className="text-xl font-black text-gray-900 mb-2">1. Main PM-Kisan ke layak hoon?</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            Paanch sawal hain. Sach-sach jawab dijiye, andaza saaf ho jayega.
            Ye sarkari faisla nahi hai — woh jaanch ke baad hi hota hai — lekin bekaar ki daud-bhaag bach sakti hai.
          </p>
          <div className="space-y-5">
            {QUESTIONS.map((q, i) => (
              <fieldset key={q.id}>
                <legend className="text-sm font-semibold text-gray-800 leading-relaxed">
                  {i + 1}. {q.text}
                </legend>
                {q.hint && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{q.hint}</p>}
                <div className="flex gap-2 mt-2">
                  {(['yes', 'no'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: v }))}
                      aria-pressed={answers[q.id] === v}
                      className={`px-5 py-2 rounded-full text-sm font-bold border transition-colors ${answers[q.id] === v ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-gray-700 border-gray-300 hover:border-emerald-500'}`}
                    >
                      {v === 'yes' ? 'Haan' : 'Nahi'}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          {answered === QUESTIONS.length && (
            <div className={`mt-6 p-4 rounded-xl border text-sm leading-relaxed ${blockers.length === 0 ? 'bg-green-50 border-green-300 text-green-900' : 'bg-red-50 border-red-200 text-red-900'}`} role="status">
              {blockers.length === 0 ? (
                <>
                  <p className="font-bold mb-1">Aapke jawabon se lagta hai aap dayre mein aa sakte hain.</p>
                  <p>Ab agla kadam registration ya status ki jaanch hai, aur woh official portal par hi hoga. Neeche ke button se seedha wahi khulega.</p>
                </>
              ) : (
                <>
                  <p className="font-bold mb-2">Kuch rukawatein dikh rahi hain:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {blockers.map((b) => <li key={b.id}>{b.blocker}</li>)}
                  </ul>
                  <p className="mt-2">Shak ho to block ke krishi adhikari se poochh lena sabse pakka rasta hai.</p>
                </>
              )}
            </div>
          )}
          {answered > 0 && answered < QUESTIONS.length && (
            <p className="mt-4 text-xs text-gray-500">{answered} / {QUESTIONS.length} sawal ho gaye. Baaki bhi de dijiye, tabhi andaza pakka hoga.</p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7 mb-6" aria-labelledby="calc">
          <h2 id="calc" className="text-xl font-black text-gray-900 mb-2">2. Ab tak kitna paisa aaya?</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Har kist ₹2,000 ki hoti hai, saal mein teen baar. Aapko kitni kistein mil chuki hain, woh chunein.
          </p>
          <label htmlFor="received" className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Mili hui kistein</label>
          <select
            id="received"
            value={received}
            onChange={(e) => setReceived(Number(e.target.value))}
            className="w-full sm:w-64 p-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:bg-white focus:border-emerald-500 outline-none text-base"
          >
            {Array.from({ length: 25 }, (_, n) => (
              <option key={n} value={n}>{n} kist{n === 1 ? '' : 'ein'}</option>
            ))}
          </select>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 text-center">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <p className="text-2xl font-black text-gray-900">₹{totalReceived.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500 mt-1">ab tak mila hua (andaaza)</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-2xl font-black text-gray-900">₹2,000</p>
              <p className="text-xs text-gray-500 mt-1">agli kist ki rakam</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-2xl font-black text-gray-900">₹6,000</p>
              <p className="text-xs text-gray-500 mt-1">poore saal ka labh</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mt-4">
            24vi kist 30 October 2026 ko jaari hui thi. 25vi ki koi sarkari tareekh abhi ghoshit nahi hai, isliye yahan tareekh ka andaza nahi lagaya gaya. Asli payment history official status page par dikhti hai.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7 mb-6" aria-labelledby="checklist">
          <h2 id="checklist" className="text-xl font-black text-gray-900 mb-2">3. Kist se pehle ye nipta lein</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Ghoshna ke baad ki bheed se achha hai ye paanch jaanch pehle ho jayein. Jo ho gaya, uspar nishan laga dijiye.
          </p>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-1" aria-hidden="true">
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-gray-500 mb-4" role="status">{doneCount} / {CHECKLIST.length} ho gaya — {progress}%</p>
          <ul className="space-y-3">
            {CHECKLIST.map((c) => (
              <li key={c.id} className="flex gap-3 items-start p-3 rounded-xl border border-gray-100 bg-gray-50/60">
                <input
                  id={`chk-${c.id}`}
                  type="checkbox"
                  checked={!!ticked[c.id]}
                  onChange={(e) => setTicked((t) => ({ ...t, [c.id]: e.target.checked }))}
                  className="mt-1 w-5 h-5 accent-emerald-700 shrink-0"
                />
                <div>
                  <label htmlFor={`chk-${c.id}`} className="text-sm font-semibold text-gray-800 cursor-pointer">{c.label}</label>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5">
                    {c.note}{' '}
                    <Link href={c.href} className="text-emerald-700 font-semibold hover:underline">{c.linkText} →</Link>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {doneCount === CHECKLIST.length && (
            <p className="mt-4 text-sm text-green-800 bg-green-50 border border-green-200 rounded-xl p-3 leading-relaxed" role="status">
              Bas, aapka kaam poora hai. Ab ghoshna ka intezaar kijiye — paisa apne kram se khate mein aayega.
            </p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7 mb-6" aria-labelledby="official">
          <h2 id="official" className="text-xl font-black text-gray-900 mb-2">4. Asli kaam yahan se, sarkari portal par</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Neeche ke button aapko seedha pmkisan.gov.in le jayenge. Aadhaar, registration number ya OTP jo bhi daalna hai, wahi daalein — is site par kabhi nahi.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {OFFICIAL.map((o) => (
              <a
                key={o.href}
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl border-2 border-emerald-100 bg-emerald-50/50 hover:border-emerald-400 transition-colors"
              >
                <span className="font-black text-emerald-900 text-sm">{o.title} ↗</span>
                <span className="block text-xs text-gray-600 mt-1 leading-relaxed">{o.desc}</span>
                <span className="block text-[11px] text-gray-400 mt-1">pmkisan.gov.in</span>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7 mb-6">
          <h2 className="text-lg font-black text-gray-900 mb-3">Hisaab wale aur tools</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            KCC liya hai to EMI ka hisaab, aur Rabi ki fasal ka bima karana hai to premium ka andaza — dono ke seedhe calculator neeche hain. December mein fasal bima ki aakhri tareekh paas aati hai, isliye premium pehle jaan lena kaam aata hai.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/calculator/kcc-loan-emi" className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors">
              KCC EMI calculator →
            </Link>
            <Link href="/calculator/pmfby-premium" className="inline-flex items-center gap-2 bg-white border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-sm font-bold px-5 py-2.5 rounded-full transition-colors">
              Fasal bima premium calculator →
            </Link>
            <Link href="/calculator" className="inline-flex items-center gap-2 text-emerald-700 hover:underline text-sm font-bold px-3 py-2.5">
              Saare calculators
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7">
          <h2 className="text-lg font-black text-gray-900 mb-3">Aksar poochha jata hai</h2>
          <div className="space-y-3 text-sm">
            <details className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">Kya yahan Aadhaar daalne se status dikh jayega?</summary>
              <p className="mt-2 text-gray-700 leading-relaxed">Nahi, aur aisa daava karne wali site se bachein. Status sirf pmkisan.gov.in par dikhta hai. Yahan se aap seedha wahi ja sakte hain, bina yahan kuch daale.</p>
            </details>
            <details className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">Upar wala layak-wala andaza kitna pakka hai?</summary>
              <p className="mt-2 text-gray-700 leading-relaxed">Ye sirf disha deta hai. Zameen ka record, parivar ki paribhasha aur rajya ki jaanch — in sab ke baad hi naam soochi mein aata hai. Isliye andaze ko sarkari faisla mat samajhiye.</p>
            </details>
            <details className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">25vi kist kab aayegi?</summary>
              <p className="mt-2 text-gray-700 leading-relaxed">
                Sarkar ne abhi tareekh ghoshit nahi ki hai. Jo tareekh bata raha hai, woh andaza laga raha hai. Taza jaankari ke liye{' '}
                <Link href="/articles/hi/pm-kisan-25vi-kist" className="text-emerald-700 font-semibold hover:underline">25vi kist wali guide</Link>{' '}
                dekhein, wahan ghoshna aur afwah ka fark bhi samjhaya hai.
              </p>
            </details>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed mt-5">
            KisanStatus.com sarkari website nahi hai. Yahan ki jaankari samjhane ke liye hai; asli kaam hamesha pmkisan.gov.in par karein. Madad chahiye to helpline 155261 hai.
          </p>
        </section>
      </div>
    </div>
  );
}
