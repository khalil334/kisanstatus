'use client';

import { useState } from 'react';
import Link from 'next/link';
import { InputField, SelectField, ResultRow, fmt, OtherCalcs, CalcHeader, CalcDisclaimer } from './CalcShared';
import { AUTHOR_NAME } from '@/lib/site-config';

const PUBLISHED = '2026-03-10T19:42:43+05:30';
const MODIFIED = '2026-12-19T12:36:00+05:30';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Rates: Kharif 2026-27 (CCEA/PIB, 13 May 2026) aur Rabi 2027-28 (30 Sep 2026).
// Ganna is list mein nahi hai — uska daam FRP se tay hota hai, MSP se nahi.
const MSP: Record<string,{name:string;msp:number;avgYield:number;season:string}> = {
  wheat:     {name:'Gehun (Wheat)',         msp:2610, avgYield:35, season:'Rabi 2027-28'},
  rice:      {name:'Dhan Common (Paddy)',   msp:2441, avgYield:25, season:'Kharif 2026-27'},
  mustard:   {name:'Sarson (Mustard)',      msp:6613, avgYield:12, season:'Rabi 2027-28'},
  chana:     {name:'Chana (Gram)',          msp:5958, avgYield:10, season:'Rabi 2027-28'},
  masur:     {name:'Masur (Lentil)',        msp:7390, avgYield:8,  season:'Rabi 2027-28'},
  maize:     {name:'Makka (Maize)',         msp:2410, avgYield:30, season:'Kharif 2026-27'},
  bajra:     {name:'Bajra (Pearl Millet)',  msp:2900, avgYield:15, season:'Kharif 2026-27'},
  cotton:    {name:'Kapas Medium (Cotton)', msp:8267, avgYield:12, season:'Kharif 2026-27'},
  soybean:   {name:'Soybean (Yellow)',      msp:5708, avgYield:10, season:'Kharif 2026-27'},
  groundnut: {name:'Moongfali (Groundnut)', msp:7517, avgYield:15, season:'Kharif 2026-27'},
  tur:       {name:'Arhar/Tur Dal',         msp:8450, avgYield:8,  season:'Kharif 2026-27'},
  moong:     {name:'Moong (Green Gram)',    msp:8780, avgYield:8,  season:'Kharif 2026-27'},
};

export default function MSPIncomeCalcPage() {
  const [crop,  setCrop]  = useState('wheat');
  const [qty,   setQty]   = useState('10');
  const [unit,  setUnit]  = useState('quintal');
  const [land,  setLand]  = useState('1');

  const cropData = MSP[crop];
  const qtyN = Number(qty)||0;
  const landN = Number(land)||1;

  let qtl = qtyN;
  if(unit==='kg')      qtl = qtyN/100;
  if(unit==='ton')     qtl = qtyN*10;
  if(unit==='hectare') qtl = cropData.avgYield * qtyN;

  const income = qtl * cropData.msp;
  const perHectare = unit==='hectare' ? income/qtyN : income/landN;

  return (
    <>

      <CalcHeader
        title="MSP Income Calculator 2026"
        subtitle="Fasal ka MSP rate jaano, kitna paisa milega government se"
        breadcrumb="MSP Income"
      />

      <div className="container-site max-w-2xl py-8">

        <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
          <span><Link href="/about" className="underline hover:text-gray-700">{AUTHOR_NAME}</Link></span>
          <span>{fmtDate(PUBLISHED)}</span>
          <span>Updated: {fmtDate(MODIFIED)}</span>
        </div>

        <div className="mb-6 p-5 bg-orange-50 border border-orange-200 rounded-xl text-sm text-gray-700 leading-relaxed">
          <p className="font-bold text-orange-900 mb-2">MSP Kya Hai — Fasal Ka Sahi Daam Jaano</p>
          <p className="mb-2">
            <strong>MSP (Minimum Support Price)</strong> ek tarah ki guarantee hai, mandi mein rate kitna bhi gir jaye, government isse kam mein aapki fasal nahi khareedne degi. Ye kisano ko bade nuksan se bachane ke liye banayi gayi hai.
          </p>
          <p className="mb-2">
            December 2026 ki misaal lein: Rabi 2027-28 ke liye gehun ka MSP ₹2,610/quintal tay hai, to 10 quintal par hisaab <strong>₹26,100</strong> banta hai. Dhan bechne wale ke liye Kharif 2026-27 ka common rate ₹2,441 hai. Dhyaan rahe, ye sarkari khareed ka rate hai — paisa tabhi milega jab fasal procurement center par quality standards par khari utre.
          </p>
          <p className="text-xs text-orange-700 mt-3">
             MSP par bechna hai to FCI ya state procurement centers ka rukh karo. E-NAM portal par bhi ek baar dekh lena.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h2 className="font-black text-gray-900 text-base mb-5">Fasal Details Bharo</h2>

          <SelectField
            label="Kaunsi fasal hai?"
            value={crop} onChange={setCrop}
            options={Object.entries(MSP).map(([k,v])=>({value:k,label:`${v.name} ₹${v.msp}/quintal`}))}
            hint="Kharif 2026-27 aur Rabi 2027-28 ke official rates — season table mein dikh raha hai"
          />
          <SelectField
            label="Fasal kisme naap rahe ho?"
            value={unit} onChange={setUnit}
            options={[
              {value:'quintal', label:'Quintal (100 kg) — sabse common'},
              {value:'kg',      label:'Kilogram (kg)'},
              {value:'ton',     label:'Ton (1000 kg)'},
              {value:'hectare', label:'Hectare (average yield se calculate)'},
            ]}
          />
          <InputField
            label={`Kitni fasal hai? (${unit})`}
            value={qty} onChange={setQty} min={0} placeholder="10"
            hint={unit==='hectare'?`${cropData.name} ka average yield: ${cropData.avgYield} quintal/hectare`:'Apni actual production daalo'}
          />
          {unit!=='hectare' && (
            <InputField
              label="Zameen kitni hai? (hectare)"
              value={land} onChange={setLand} min={0} placeholder="1"
              hint="Per hectare income calculate karne ke liye"
            />
          )}

          {qtl>0 && (
            <div className="mt-4 bg-orange-50 border-2 border-orange-200 rounded-2xl p-5">
              <p className="text-xs text-orange-700 font-bold uppercase tracking-wide mb-3">
                 {cropData.name} MSP Income ({cropData.season})
              </p>
              <ResultRow label="MSP Rate" value={`₹${cropData.msp.toLocaleString('en-IN')}/quintal`} />
              <ResultRow label="Total Fasal (quintal)" value={`${qtl.toFixed(2)} qtl`} />
              <ResultRow label="Per Hectare Income" value={fmt(perHectare)} />
              <ResultRow label="Total MSP Income" value={fmt(income)} bold highlight />

              <div className="mt-3 p-3 bg-white rounded-xl text-xs text-gray-700">
                <p className="font-bold mb-1">Iska Matlab:</p>
                <p>Aapke paas {qtl.toFixed(2)} quintal {cropData.name} hai. MSP rate ₹{cropData.msp}/quintal hai. Total income {fmt(income)} hogi. Agar {landN} hectare zameen hai to per hectare {fmt(perHectare)} milega.</p>
              </div>

              <div className="mt-3 pt-3 border-t border-orange-200 text-xs text-orange-700">
                 Rate {cropData.season} ka hai. Bechne se pehle apne procurement center par usi season ki khareed aur quality shartein confirm kar lein.
              </div>
            </div>
          )}

          <div className="mt-5">
            <p className="font-bold text-gray-900 text-xs mb-3">Fasal-wise MSP Rate — Kharif 2026-27 / Rabi 2027-28</p>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-orange-600 text-white">
                    <th className="p-2 text-left">Fasal</th>
                    <th className="p-2 text-left">Season</th>
                    <th className="p-2 text-right">MSP (₹/quintal)</th>
                    <th className="p-2 text-right">Avg Yield</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(MSP).map(([k,v],i)=>(
                    <tr key={k} className={i%2===0?'bg-white':'bg-orange-50/30'}>
                      <td className="p-2 font-medium">{v.name}</td>
                      <td className="p-2 text-gray-500">{v.season}</td>
                      <td className="p-2 text-right font-bold text-orange-700">₹{v.msp.toLocaleString('en-IN')}</td>
                      <td className="p-2 text-right text-gray-500">{v.avgYield} qtl/ha</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <h3 className="font-black text-gray-900 text-sm mb-4">MSP Par Fasal Kaise Bechein</h3>
          <div className="space-y-3">
            {[
              {n:1,s:'Pehle fasal taiyar karo, safai, grading, moisture check, sab FCI standards ke hisaab se'},
              {n:2,s:'Nazdiki procurement center dhundo — FCI, MARKFED, ya state agency ke centers hote hain'},
              {n:3,s:'Documents saath rakho: Aadhaar, land records, bank passbook, crop proof (parchi)'},
              {n:4,s:'Wahan fasal weigh hogi aur quality check hoga, standards match kiya to seedha MSP par khareed lenge'},
              {n:5,s:'Payment aam taur pe 24-72 ghante ke andar bank account mein aa jati hai, direct transfer'},
              {n:6,s:'Receipt zaroor sambhal ke rakho, kabhi bhi kaam aa sakti hai'},
            ].map(({n,s})=>(
              <div key={n} className="flex gap-3 items-start">
                <span className="w-7 h-7 rounded-full bg-orange-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{n}</span>
                <p className="text-sm text-gray-700">{s}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
            <p className="text-xs text-green-800 font-bold mb-1">Documents Checklist:</p>
            <ul className="text-xs text-green-700 space-y-0.5 ml-4">
              <li>✓ Aadhaar card</li>
              <li>✓ Land records (khasra/khatauni)</li>
              <li>✓ Bank passbook (linked with Aadhaar)</li>
              <li>✓ Crop proof (parchi, bill)</li>
              <li>✓ Phone number (OTP ke liye)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-black text-gray-900 text-sm mb-3">MSP Se Maximum Fayda Kaise Uthao</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-green-50 border border-green-200 rounded-xl">
              <p className="font-bold text-green-900 mb-1">Quality Maintain Karo</p>
              <p className="text-green-800">Moisture aur grading theek rakho — quality achhi hogi tabhi reject hone ka risk nahi rahega</p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="font-bold text-blue-900 mb-1">Sahi Center Chuno</p>
              <p className="text-blue-800">FCI, MARKFED ya state procurement centers hi MSP dete hain, private traders isse bachte hain</p>
            </div>
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl">
              <p className="font-bold text-purple-900 mb-1">Time Par Becho</p>
              <p className="text-purple-800">Harvest hote hi jaldi bech do, storage cost bhi bachegi aur mandi ki rush se bhi bach jaoge</p>
            </div>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="font-bold text-amber-900 mb-1">E-NAM Use Karo</p>
              <p className="text-amber-800">Ek baar E-NAM par bhi try karo — multiple buyers compete karte hain, kabhi behtar rate mil jata hai</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="font-bold text-yellow-900 text-sm mb-2">MSP Mein Aksar Yeh Galtiyan Hoti Hain:</p>
          <ul className="space-y-1.5 text-xs text-yellow-800">
            <li>Private trader ke paas MSP ki umeed se jana, woh apna hi rate dete hain, MSP nahi</li>
            <li>Moisture ya grading kharab hona — isse fasal seedhe reject ho sakti hai</li>
            <li>Documents bhool jana, bina inke procurement possible nahi hota</li>
            <li>Der se pahunchna — mandi mein rush ho jata hai, ghante wait karna padta hai</li>
            <li>Receipt na lena, baad mein koi dispute ho to proof nahi milega</li>
          </ul>
        </div>

        <CalcDisclaimer note="Kharif rates CCEA ke 13 May 2026 faisle aur Rabi rates 30 September 2026 ke faisle par hain (PIB). Grade A dhan ₹2,461 aur long-staple kapas ₹8,667 hai. Asal khareed, quality aur center ki jaankari apne rajya ke procurement center se confirm karein." />
        <p className="mt-3 text-xs text-gray-600">
          Official source:{' '}
          <a href="https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160617&lang=1&reg=3" target="_blank" rel="noopener noreferrer" className="underline font-semibold">PIB — Rabi MSP 2027-28</a>
          {' · '}Kist ka status dekhna hai to seedha{' '}
          <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-semibold">pmkisan.gov.in</a>
          {' '}par jayen, Aadhaar/OTP wahin official site par hi dalein.
        </p>

        <OtherCalcs current="/calculator/msp-income" />

        <div className="mt-6 p-5 bg-orange-50 border border-orange-200 rounded-xl">
          <p className="font-bold text-orange-900 text-sm mb-3">MSP Se Related Guides</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Link href="/articles/PmKisan24viKist2026" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
               PM Kisan Status, ₹6,000 Free
            </Link>
            <Link href="/articles/KisanCreditCardOnlineApply2026" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
               KCC Loan — Kheti Ke Liye Paisa
            </Link>
            <Link href="/articles/PmfbyCropInsurance2026" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
               Fasal Bima. MSP Ke Sath Zaroori
            </Link>
            <Link href="/articles/soil-health-card-complete-guide-2026" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
              Soil Health Card — Better Yield
            </Link>
            <Link href="/calculator/crop-profit" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
               Kheti Munafa Calculator
            </Link>
            <Link href="/articles/NanoDap500mlPriceInIndia2026" className="p-3 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-orange-600 hover:text-white transition-colors">
               Nano DAP. Kam Kharcha
            </Link>
          </div>
        </div>

        <div className="mt-6 p-5 bg-gray-50 border border-gray-200 rounded-xl">
          <p className="font-bold text-gray-900 text-sm mb-3">MSP Ke Baare Mein Aksar Sawaal</p>
          <div className="space-y-3 text-xs">
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">MSP kya hota hai?</summary>
              <p className="mt-2 text-gray-700">MSP matlab Minimum Support Price — ek guaranteed minimum rate jo government kisanon ki fasal ke liye tay karti hai. Mandi mein rate kitna bhi gir jaye, isse kam mein fasal nahi bikegi. Isse kisano ka bada nuksan hone se bach jata hai.</p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">MSP par fasal kaise bechein?</summary>
              <p className="mt-2 text-gray-700">Nazdiki FCI, MARKFED ya state procurement center par jaana hota hai. Wahan quality check aur weighing ke baad MSP par khareed lete hain, aur payment 24-72 ghante mein account mein aa jati hai. Saath mein Aadhaar, land records aur bank passbook rakhna zaroori hai.</p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">Kya sabhi fasalon par MSP milta hai?</summary>
              <p className="mt-2 text-gray-700">23 fasalon par MSP milta hai, gehun, dhaan, makka, bajra, kapas, sarson, moongfali, dal, ganna aur baaki. Par har jagah procurement center nahi hota, isliye apne state mein kaunsi fasal procure hoti hai ye pehle check kar lena.</p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">Gehun aur dhan ka MSP rate ab kitna hai?</summary>
              <p className="mt-2 text-gray-700">December 2026 mein do season ke rate saath chal rahe hain — Rabi 2027-28 mein gehun ₹2,610, sarson ₹6,613, chana ₹5,958; Kharif 2026-27 mein dhan (common) ₹2,441, kapas (medium) ₹8,267, arhar ₹8,450 per quintal. Poori list upar table mein season ke saath hai.</p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="font-bold text-gray-900 cursor-pointer">MSP se zyada price kaise milega?</summary>
              <p className="mt-2 text-gray-700">MSP toh sirf minimum hai, agar mandi mein rate usse zyada chal raha hai, wahan bech do. E-NAM par online becho toh multiple buyers compete karte hain aur kabhi behtar rate mil jata hai. FPO se judna aur organic farming karna bhi premium price dilwa sakta hai.</p>
            </details>
          </div>
        </div>
      </div>
    </>
  );
}
