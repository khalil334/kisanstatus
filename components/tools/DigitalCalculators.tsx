'use client';

import { useMemo, useState } from 'react';

const inr = (n: number) =>
  '₹' + Math.round(n).toLocaleString('en-IN');

const CROPS = [
  { name: 'Gehun (Rabi 2027-28)', msp: 2610 },
  { name: 'Dhan / Paddy (Kharif 2026-27)', msp: 2441 },
  { name: 'Sarson / Mustard', msp: 6613 },
  { name: 'Chana', msp: 5958 },
  { name: 'Makka / Maize', msp: 2410 },
  { name: 'Bajra', msp: 2900 },
];

type Tab = 'msp' | 'khad' | 'bima' | 'kcc';

// Is dafa sirf MSP wala hissa digital kiya hai. Khad, bima aur KCC
// wale hisse daily fixes ke saath ek ek karke aayenge, ek saath sab nahi.
const TABS: { id: Tab; label: string; sub: string; icon: string }[] = [
  { id: 'msp', label: 'MSP Hisaab', sub: 'Fasal bechne par kitna milega', icon: '🌾' },
];

function Field({
  label, hint, value, set, min, max, step = 1, suffix,
}: {
  label: string; hint?: string; value: number; set: (n: number) => void;
  min: number; max: number; step?: number; suffix?: string;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-base font-bold text-gray-900">{label}</span>
        <span className="flex items-center gap-1">
          <input
            type="number" inputMode="decimal" value={value} min={min}
            onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))}
            className="w-28 rounded-xl border-2 border-emerald-200 bg-emerald-50 px-3 py-2 text-right text-lg font-black text-emerald-950 outline-none focus:border-emerald-600"
          />
          {suffix ? <span className="text-sm font-bold text-gray-500">{suffix}</span> : null}
        </span>
      </span>
      {hint ? <span className="mt-1 block text-sm text-gray-500">{hint}</span> : null}
      <input
        type="range" min={min} max={max} step={step} value={Math.min(value, max)}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-3 w-full accent-emerald-700"
        aria-label={label}
      />
    </label>
  );
}

function Result({ title, value, lines }: { title: string; value: string; lines: string[] }) {
  return (
    <div className="rounded-3xl bg-[#123524] p-5 text-white shadow-lg sm:p-6">
      <div className="text-sm font-bold uppercase tracking-wide text-amber-300">{title}</div>
      <div className="mt-1 break-words text-4xl font-black leading-tight sm:text-5xl">{value}</div>
      <div className="mt-4 space-y-1.5 border-t border-white/20 pt-4 text-[15px] leading-relaxed text-emerald-50">
        {lines.map((l) => <div key={l}>{l}</div>)}
      </div>
    </div>
  );
}

export default function DigitalCalculators() {
  const [tab, setTab] = useState<Tab>('msp');
  const [crop, setCrop] = useState(0);
  const [quintal, setQuintal] = useState(20);
  const [costQ, setCostQ] = useState(150);
  const [acre, setAcre] = useState(2);
  const [nDose, setNDose] = useState(50);
  const [pDose, setPDose] = useState(25);
  const [kDose, setKDose] = useState(15);
  const [sumAcre, setSumAcre] = useState(50000);
  const [season, setSeason] = useState(1.5);
  const [loan, setLoan] = useState(200000);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(7);
  const [copied, setCopied] = useState(false);

  const r = useMemo(() => {
    if (tab === 'msp') {
      const gross = CROPS[crop].msp * quintal;
      const kharcha = costQ * quintal;
      return {
        title: 'Haath mein aane wala andaza',
        value: inr(Math.max(0, gross - kharcha)),
        lines: [
          `${CROPS[crop].name} · MSP ${inr(CROPS[crop].msp)} / quintal`,
          `Kul rakam: ${inr(gross)}  (${quintal} quintal)`,
          `Mandi kharcha kata: − ${inr(kharcha)}  (${inr(costQ)} / quintal, aapka dala hua)`,
          'Formula: MSP × quintal − kharcha. Asli bhav mandi aur quality par badal sakta hai.',
        ],
      };
    }
    if (tab === 'khad') {
      const dapKg = (pDose / 0.46) * acre;
      const nFromDap = (pDose / 0.46) * 0.18;
      const ureaKg = (Math.max(0, nDose - nFromDap) / 0.46) * acre;
      const mopKg = (kDose / 0.6) * acre;
      return {
        title: `${acre} acre ke liye khad`,
        value: `Urea ${(ureaKg / 45).toFixed(1)} bori`,
        lines: [
          `Urea: ${ureaKg.toFixed(0)} kg  (45 kg wali ${(ureaKg / 45).toFixed(1)} bori)`,
          `DAP: ${dapKg.toFixed(0)} kg  (50 kg wali ${(dapKg / 50).toFixed(1)} bori)`,
          `MOP: ${mopKg.toFixed(0)} kg  (50 kg wali ${(mopKg / 50).toFixed(1)} bori)`,
          'DAP mein pehle se 18% Nitrogen hota hai, woh Urea mein se ghata diya gaya hai — dohari khad nahi padegi.',
          'Dose apni mitti jaanch / rajya ki sifarish se daalein. Ye hisaab sirf bori ginne ke liye hai.',
        ],
      };
    }
    if (tab === 'bima') {
      const total = sumAcre * acre * (season / 100);
      return {
        title: 'Aapka premium (andaza)',
        value: inr(total),
        lines: [
          `${acre} acre × ${inr(sumAcre)} bima rakam × ${season}% dar`,
          `Prati acre: ${inr(total / Math.max(acre, 0.01))}`,
          'PMFBY mein kisan ka hissa: Kharif 2%, Rabi 1.5%, vyavsayik/bagwani fasal 5% tak. Baaki premium sarkar deti hai.',
          'Asli rakam fasal, jila aur bima rakam par tay hoti hai — aavedan official portal par karein.',
        ],
      };
    }
    const interest = (loan * rate * months) / 1200;
    return {
      title: 'Kul byaj (andaza)',
      value: inr(interest),
      lines: [
        `Loan ${inr(loan)} · ${months} mahine · ${rate}% saalana`,
        `Wapas kul dena hoga: ${inr(loan + interest)}`,
        'Formula: loan × dar × mahine ÷ 1200 (seedha byaj).',
        'Samay par chukane par byaj chhoot mil sakti hai, isliye bank se likhit mein dar zaroor lein.',
      ],
    };
  }, [tab, crop, quintal, costQ, acre, nDose, pDose, kDose, sumAcre, season, loan, months, rate]);

  const shareText = `${r.title}: ${r.value}\n${r.lines.join('\n')}\nHisaab: https://kisanstatus.com/tools`;

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-4 pt-6 sm:px-6" aria-label="Digital kisan calculators">
      <div className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-xl">
        <div className="bg-gradient-to-br from-[#123524] via-emerald-900 to-emerald-700 p-5 text-white sm:p-7">
          <div className="text-sm font-black uppercase tracking-widest text-amber-300">
            Muft · Bina Aadhaar · Bina OTP
          </div>
          <div className="mt-2 text-3xl font-black leading-tight sm:text-4xl" style={{ color: '#fff' }}>
            Kisan Digital Calculator
          </div>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-emerald-50">
            Bade button dabao, number daalo, jawab saamne. Har hisaab ke neeche formula bhi
            likha hai taaki samajh aaye rakam aayi kahan se.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 p-4 sm:p-6 sm:max-w-sm">
          {TABS.map((t) => (
            <button
              key={t.id} type="button" onClick={() => { setTab(t.id); setCopied(false); }}
              aria-pressed={tab === t.id}
              className={`rounded-3xl border-2 p-4 text-left transition ${
                tab === t.id
                  ? 'border-emerald-700 bg-emerald-700 text-white shadow-lg'
                  : 'border-emerald-100 bg-emerald-50 text-emerald-950 hover:border-emerald-400'
              }`}
            >
              <span className="text-3xl" aria-hidden>{t.icon}</span>
              <span className="mt-2 block text-lg font-black leading-tight">{t.label}</span>
              <span className={`mt-1 block text-sm leading-snug ${tab === t.id ? 'text-emerald-50' : 'text-gray-600'}`}>
                {t.sub}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-6 px-4 pb-6 sm:px-6 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl bg-amber-50/70 p-5">
            {tab === 'msp' && (
              <>
                <label className="block">
                  <span className="text-base font-bold text-gray-900">Fasal chunein</span>
                  <select
                    value={crop} onChange={(e) => setCrop(Number(e.target.value))}
                    className="mt-2 w-full rounded-2xl border-2 border-emerald-200 bg-white px-4 py-3.5 text-lg font-bold text-gray-900 outline-none focus:border-emerald-600"
                  >
                    {CROPS.map((c, i) => (
                      <option key={c.name} value={i}>{c.name} — {inr(c.msp)}/quintal</option>
                    ))}
                  </select>
                </label>
                <Field label="Kitni fasal hai?" hint="Mandi le jaane wali kul matra" value={quintal} set={setQuintal} min={1} max={200} suffix="quintal" />
                <Field label="Mandi kharcha prati quintal" hint="Dhadai, tulai, aadhath — jo lage, wohi daalein. Na lage to 0" value={costQ} set={setCostQ} min={0} max={600} step={10} suffix="₹" />
              </>
            )}
            {tab === 'khad' && (
              <>
                <Field label="Khet kitna hai?" value={acre} set={setAcre} min={0.5} max={25} step={0.5} suffix="acre" />
                <Field label="Nitrogen (N) dose" hint="Prati acre kg — mitti jaanch card par likha hota hai" value={nDose} set={setNDose} min={0} max={120} suffix="kg/acre" />
                <Field label="Phosphorus (P) dose" value={pDose} set={setPDose} min={0} max={80} suffix="kg/acre" />
                <Field label="Potash (K) dose" value={kDose} set={setKDose} min={0} max={80} suffix="kg/acre" />
              </>
            )}
            {tab === 'bima' && (
              <>
                <label className="block">
                  <span className="text-base font-bold text-gray-900">Fasal ka mausam</span>
                  <span className="mt-2 grid grid-cols-3 gap-2">
                    {[{ l: 'Kharif 2%', v: 2 }, { l: 'Rabi 1.5%', v: 1.5 }, { l: 'Bagwani 5%', v: 5 }].map((s) => (
                      <button key={s.l} type="button" onClick={() => setSeason(s.v)} aria-pressed={season === s.v}
                        className={`rounded-2xl border-2 px-2 py-3 text-base font-black ${season === s.v ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-emerald-200 bg-white text-emerald-950'}`}>
                        {s.l}
                      </button>
                    ))}
                  </span>
                </label>
                <Field label="Khet kitna hai?" value={acre} set={setAcre} min={0.5} max={25} step={0.5} suffix="acre" />
                <Field label="Bima rakam prati acre" hint="Jila/fasal ke hisaab se tay hoti hai" value={sumAcre} set={setSumAcre} min={10000} max={150000} step={5000} suffix="₹" />
              </>
            )}
            {tab === 'kcc' && (
              <>
                <Field label="Loan kitna liya?" value={loan} set={setLoan} min={10000} max={500000} step={10000} suffix="₹" />
                <Field label="Kitne mahine ke liye?" value={months} set={setMonths} min={3} max={36} suffix="mahine" />
                <label className="block">
                  <span className="text-base font-bold text-gray-900">Byaj dar</span>
                  <span className="mt-2 grid grid-cols-2 gap-2">
                    {[{ l: 'Aam dar 7%', v: 7 }, { l: 'Samay par chukaya 4%', v: 4 }].map((s) => (
                      <button key={s.l} type="button" onClick={() => setRate(s.v)} aria-pressed={rate === s.v}
                        className={`rounded-2xl border-2 px-2 py-3 text-base font-black ${rate === s.v ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-emerald-200 bg-white text-emerald-950'}`}>
                        {s.l}
                      </button>
                    ))}
                  </span>
                  <span className="mt-2 block text-sm text-gray-500">
                    4% wali dar samay par chukane ki chhoot ke baad ka andaza hai, har bank/case mein pakka nahi.
                  </span>
                </label>
              </>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <Result title={r.title} value={r.value} lines={r.lines} />
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(shareText); setCopied(true); } catch { setCopied(false); }
                }}
                className="rounded-2xl bg-amber-400 px-4 py-3.5 text-base font-black text-amber-950 shadow hover:bg-amber-300"
              >
                {copied ? '✓ Copy ho gaya' : 'Hisaab copy karo'}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank" rel="noopener noreferrer"
                className="rounded-2xl bg-[#25D366] px-4 py-3.5 text-center text-base font-black text-emerald-950 shadow hover:brightness-105"
              >
                WhatsApp bhejo
              </a>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Ye sirf andaza hai, sarkari faisla nahi. Asli kaam official portal par hota hai —
              PM-Kisan ke liye{' '}
              <a className="font-bold text-emerald-800 underline" href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer">pmkisan.gov.in</a>,
              fasal bima ke liye{' '}
              <a className="font-bold text-emerald-800 underline" href="https://pmfby.gov.in" target="_blank" rel="noopener noreferrer">pmfby.gov.in</a>.
              Yahan Aadhaar, OTP ya bank jaankari kabhi nahi maangi jati.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
