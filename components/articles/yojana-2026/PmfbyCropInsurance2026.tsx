import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SI, StepList, IB, WB, DB, SH, RelatedArticles, AuthorBox, BottomNav, Disclaimer, CalcBanner, FAQBlock, fmtDate } from '@/components/ArticleShared';
import OfficialLinkButton from '@/components/OfficialLinkButton';
import type { ArticleMeta } from '@/lib/articles-data';
import { AUTHOR_NAME } from '@/lib/site-config';

const PUBLISHED = '2026-06-20T21:34:06+05:30';
const MODIFIED = '2027-01-01T21:38:00+05:30';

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
  { slug: 'KisanCreditCardOnlineApply2026', title: 'KCC Online Apply' },
  { slug: 'AgriStackKyaHai2026', title: 'AgriStack Farmer ID Guide' },
  { slug: 'soil-health-card-complete-guide-2026', title: 'Soil Health Card Guide' },
];

const FAQS_DATA = [
  {
    q: 'PMFBY enrollment kaise hota hai?',
    a: 'Agar aapne KCC ya crop loan liya hai toh bank khud enrollment kar deta hai. Aapko premium katne ki entry passbook mein dikh jaayegi. Bina loan wale kisan pmfby.gov.in par ya nazdeeki CSC se form bhar sakte hain. Har season ki cut-off date state aur crop ke hisaab se alag hoti hai, isliye apne rajya ki notification ya pmfby.gov.in par hi confirm karein.',
  },
  {
    q: 'Premium kitna dena padta hai?',
    a: 'Kharif fasal par sum insured ka 2%, Rabi par 1.5%, aur baagwani/commercial crops par 5%. Baaki premium kendra aur rajya sarkar milkar bharti hain. Yani ₹50,000 ki dhaan ki fasal ke liye aapki jeb se sirf ₹1,000 jaayenge.',
  },
  {
    q: 'Claim ka paisa kab tak aata hai?',
    a: 'Claim settlement ki time-limit scheme ki Operational Guidelines mein tay hai, lekin practice mein yield data (CCE) aur premium subsidy state se aane par nirbhar karta hai. Isliye der ho sakti hai. Exact status pmfby.gov.in par dekhein aur der hone par grievance register karke complaint number le lein ya KRPH 14447 par baat karein.',
  },
  {
    q: 'Kya batai (tenant) par kheti karne wala kisan bhi le sakta hai?',
    a: 'Le sakta hai, lekin kuch states mein tenancy ka proof maanga jaata hai. Landowner ka NOC ya lease agreement. Documents pehle taiyar rakhein toh CSC par kaam ek hi visit mein ho jaata hai.',
  },
  {
    q: 'Claim reject kyun ho jaata hai?',
    a: 'Sabse aam wajah, nuksan ki soochna 72 ghante ke andar nahi di. Iske alawa premium ka na bharna, crop ka notified list mein na hona, ya adhure documents. Premium receipt aur policy number hamesha sambhal kar rakhein.',
  },
  {
    q: 'Sirf mere khet ka nuksan hua hai, poore gaon ka nahi. Tab bhi claim milega?',
    a: 'Haan. Ola, baadh ya landslide jaise localized nuksan par individual assessment hota hai. Shart yahi hai ki 72 ghante ke andar 14447 par ya Crop Insurance app se report kar dein.',
  },
  {
    q: 'Kya PMFBY lena zaroori hai?',
    a: 'Nahi. Kharif 2020 se scheme sabhi kisano, loanee bhi, ke liye voluntary kar di gayi hai. Loan wale kisan ko bahar rehna ho toh enrollment ki cut-off date se saat din pehle apni bank branch mein ek simple declaration dena hota hai.',
  },
  {
    q: 'Application status online kahan dikhta hai?',
    a: 'pmfby.gov.in kholiye, "Application Status" mein jaakar receipt/policy number ya Aadhaar daaliye. Policy number, premium paid aur coverage, sab ek hi table mein dikh jaata hai.',
  },
  {
    q: 'Shikayat ke liye kis number par call karein?',
    a: 'Krishi Rakshak Portal aur Helpline (KRPH) 14447 par. Yeh PMFBY ki grievance redressal ke liye kendra sarkar dwara launch ki gayi centralised helpline hai. Iske alawa pmfby.gov.in ke grievance section se online complaint register kar sakte hain. State-wise alag helpline bhi ho sakti hai, jo portal ke "Contact Us" section mein milti hai.',
  },
  {
    q: 'Survey ya khasra number galat register ho gaya, kya karein?',
    a: 'Enrollment window band hone se pehle CSC ya bank branch jaakar correction karwa lein, sahi Khatauni ki copy saath rakhein. Galat survey number claim ke waqt sabse bada roda banta hai, isliye enrollment ke turant baad status check karke details mila lena samajhdari hai.',
  },
  {
    q: 'Bihar mein PMFBY kab se milega?',
    a: 'Rabi 2026-27 season se. Enrollment 15 November 2026 se 15 January 2027 tak khula hai, aur scheme Bihar State Crop Assistance Scheme ki jagah legi. Rabi fasal par aapka premium sum insured ka 1.5% hi rahega, baaki sarkar bharegi.',
  },
  {
    q: 'Mobile app se enrollment ho sakta hai?',
    a: 'Haan, Play Store par "Crop Insurance" app hai. Process portal jaisa hi hai. Network kamzor ho toh CSC ya website behtar rehti hai, kyunki aadhe form par app atakne se dobara shuru karna padta hai.',
  },
];

export default function PmfbyCropInsurance2026({ article }: { article: ArticleMeta }) {

  return (
    <>

      <div className="bg-[var(--color-primary)] py-8">
        <div className="container-site max-w-3xl">
          <nav className="text-green-200 text-xs mb-3 flex flex-wrap gap-1 items-center">
            <Link href="/" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">Articles</Link>
            <span>/</span>
            <span className="text-white font-bold">Fasal Bima Yojana</span>
          </nav>
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">PMFBY Guide 2026</span>
          <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
            PMFBY Crop Insurance 2026: Status Check, 2% Premium Aur Claim Ka Poora Process
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-green-200">
            <span><Link href="/about" className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded">{AUTHOR_NAME}</Link></span>
            <span>{fmtDate(PUBLISHED)}</span>
            <span>Updated: {fmtDate(MODIFIED)}</span>
            <span>10 min read</span>
          </div>
        </div>
      </div>

      <div className="container-site max-w-3xl py-8">

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src={article.ogImage || '/images/articles/pmfby-crop-insurance-2026/hero-image.webp'}
            alt="PMFBY crop insurance India 2026, kisan fasal suraksha yojana enrollment"
            width={1200}
            height={630}
            className="w-full object-cover"
            style={{ maxHeight: '420px', objectPosition: 'center' }}
            priority
            decoding="sync"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Chhoti si premium, badi suraksha
          </p>
        </div>

        <div className="my-6 p-5 bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-xl">
          <p className="text-sm leading-relaxed mb-2">
            <strong>1 January 2027 ki taaza sthiti: Rajasthan mein Rabi bima ki tareekh badh gayi hai.</strong>{' '}
            Wahan aakhri tareekh 31 December 2026 thi, lekin rajya sarkar ne use badha kar{' '}
            <strong>15 January 2027</strong> kar diya hai — ye ghoshna Krishi Aayukt Naresh Goyal ne
            31 December ko Jaipur mein ki, aur 1 January ki khabron mein aayi. Bihar mein bhi window{' '}
            <strong>15 January 2027</strong> tak khuli hai. Uttar Pradesh, Madhya Pradesh aur Haryana mein
            enrollment 31 December ko band ho chuka hai, Maharashtra, Odisha aur Himachal Pradesh mein
            15 December ko hi nikal gaya tha. Rajasthan ke gair-rini kisan ke liye ek aur rahat hai: buwai
            praman-patra ya jamabandi verification mein dikkat ho to ₹10 ke stamp paper par notary se
            pramanit swaghoshna patra dekar bhi aavedan ho sakega. Aavedan CSC se ya seedha{' '}
            <a href="https://pmfby.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-bold">pmfby.gov.in</a>{' '}
            par hoga — aakhri din ka intezaar mat karo, fasal aur rakba sahi bharo, galat jaankari par claim
            baad mein rukta hai.
          </p>
          <p className="text-sm leading-relaxed mb-2">
            Nuksan wali ghadi samajh lo. Ola, baadh, jal-bharav ya katai ke baad khet mein rakhi fasal ka
            nuksan ho to khabar <strong>72 ghante ke andar</strong> deni hoti hai — helpline{' '}
            <strong>14447</strong>, Crop Insurance app, bank ya krishi daftar, kisi ek raste se. Ye khabar
            der se di to company claim rok sakti hai, isliye photo pehle lo, phir turant report karo. Claim
            ki sthiti dekhne ka tareeka hamare{' '}
            <Link href="/yojana/fasal-bima-claim-status-check" className="underline font-bold">Fasal Bima Claim Status</Link>{' '}
            page par alag se diya hai.
          </p>
          <p className="text-sm leading-relaxed">
            Rajasthan aur Bihar ke kisan ke liye abhi waqt hai: apni fasal aur zila notified hai ya nahi, ye{' '}
            <a href="https://pmfby.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-bold">pmfby.gov.in</a>{' '}
            par confirm karke premium bharo, rakam ka andaza pehle{' '}
            <Link href="/calculator/pmfby-premium" className="underline font-bold">Fasal Bima Premium Calculator</Link>{' '}
            par laga lo. Kagaz mein khatauni, Aadhaar aur bank passbook saath rakho. Aur jinki policy ban
            chuki hai, woh raseed aur policy number ki photo phone mein sambhal lein — claim ke waqt yehi
            sabse pehle manga jaata hai, aur bank khata badla ho to insurer ko pehle se bata dein, warna
            claim ka paisa purane khate mein atakta hai.
          </p>
        </div>

        <div className="my-6 p-5 bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-400 dark:border-amber-700 border-l-[6px] rounded-xl">
          <h2 className="text-base font-black text-amber-800 dark:text-amber-300 mb-2">Socho Zara</h2>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed mb-2">
            Poora saal ki mehnat. Beej, khaad, mazdoori par lakho ka kharch. Phir ek raat ka ola ya ek sukha season. Aur sab mitti mein.
          </p>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
            Fasal bima isi dar ka jawab hai. ₹1 lakh ki kharif fasal ka aapka hissa sirf ₹2,000 banta hai. Baaki premium sarkar bharti hai.
          </p>
        </div>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pmfby-crop-insurance-2026/infographic.webp"
            alt="PMFBY infographic, premium rates, coverage, claim timeline explained visually"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Premium, coverage aur claim — ek nazar mein
          </p>
        </div>

        <section className="mb-8">
          <SH>PMFBY Kya Hai?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Poora naam. Pradhan Mantri Fasal Bima Yojana. 2016 se chal rahi hai. Soch simple hai: sukha, baadh, toofan, ola ya keede-bimari se fasal barbaad ho jaaye toh muawza seedha kisan ke bank account mein aaye, aur premium itna kam ho ki chhota kisan bhi bhar sake.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ek nayi baat jo bahut kisano ko nahi pata. Krishi Mantralaya ke revised framework ke mutabik <strong>jangli janwaron ke hamle se hue fasal nuksan</strong> ko localized risk category mein <strong>paanchve add-on cover</strong> ke roop mein shaamil kiya gaya hai, aur <strong>dhaan ki doob (paddy inundation)</strong>, jo 2018 mein hata di gayi thi. Dobara localized calamity cover ke roop mein laayi gayi hai; ye Kharif 2026 season se lagoo hone ki baat kahi gayi hai. Dhyan rahe, add-on cover <strong>optional</strong> hote hain: kaunse jangli janwar aur kaunse zile/insurance unit cover honge, ye <strong>aapka rajya notify karta hai</strong>. Isliye apne state ki season notification zaroor check karein.{' '}
            <span className="text-xs">
              (Source: <Src href="https://www.newindianexpress.com/states/odisha/2025/Nov/19/pmfby-to-cover-crop-loss-by-animal-attack-inundation">New Indian Express, 19/11/2025</Src>)
            </span>
          </p>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-center">
              <p className="font-black text-green-800 dark:text-green-300 text-xl">2%</p>
              <p className="text-[10px] text-[var(--color-text-muted)]">Kharif</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl text-center">
              <p className="font-black text-blue-800 dark:text-blue-300 text-xl">1.5%</p>
              <p className="text-[10px] text-[var(--color-text-muted)]">Rabi</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-center">
              <p className="font-black text-amber-800 dark:text-amber-300 text-xl">5%</p>
              <p className="text-[10px] text-[var(--color-text-muted)]">Horticulture</p>
            </div>
          </div>
          <IB>
            <strong>Example:</strong> Gehun (Rabi), Sum Insured ₹50,000. Aapka premium 1.5% = ₹750. Fasal poori kharab ho jaaye toh poora ₹50,000 milega.
          </IB>
        </section>

        <section className="mb-8">
          <SH>Kharif 2026 Mein Kitne Kisan Jude?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Scheme kitni badi hai, ye ek aankde se samajh aata hai. Kharif 2026 mein 27 August tak <strong>241.38 lakh kisano</strong> ne apni fasal ka bima karwaya, kul <strong>278.12 lakh hectare</strong> par. Pichhle Kharif se zyada — 2025 mein isi waqt tak 229.77 lakh kisan aur 269.38 lakh hectare the. Matlab ek saal mein lagbhag 12 lakh kisan aur badhe, aur insured area bhi badha.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            2016 se ab tak ki ginti aur badi hai. Kharif 2016 se Rabi 2025-26 tak <strong>92.46 crore se zyada kisan applications</strong> ka bima hua, aur <strong>26.33 crore kisan applications</strong> ko claims mein <strong>₹2.06 lakh crore se zyada</strong> ka muawza mila. Isi saal ke Budget mein scheme ke liye <strong>₹12,200 crore</strong> rakhe gaye hain.{' '}
            <span className="text-xs">
              (Source: <Src href="https://ddindia.co.in/2026/08/pm-fasal-bima-yojana-a-decade-of-protecting-farmers-against-crop-risks/">DD India, August 2026</Src>; <Src href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9735_20260829_18493301.pdf">PIB backgrounder, 29/08/2026</Src>)
            </span>
          </p>
        </section>

        <section className="mb-8">
          <SH>Kya Kya Cover Hota Hai?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Coverage kaafi wide hai. Bijai na ho paane (prevented sowing) se lekar katayi ke baad khet mein sookh rahi fasal tak. Do zaroori sharten samajh lein: <strong>prevented sowing</strong> tab lagta hai jab notified area mein baarish ki bhaari kami ya adverse season ki wajah se bijai ho hi na paaye (SI ka 25% tak), aur <strong>post-harvest loss</strong> sirf un fasalon par lagta hai jo katayi ke baad khet mein “cut and spread” halat mein sukhne ke liye rakhi jaati hain. Wo bhi <strong>zyada se zyada 2 hafte</strong> tak, aur cyclone, cyclonic baarish ya besmausam baarish jaise perils ke liye. Lekin kuch cheezein saaf bahar hain:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <p className="font-black text-green-800 dark:text-green-300 text-sm mb-2">Cover Hai</p>
              <ul className="text-xs text-[var(--color-text-muted)] space-y-1">
                <li>✓ Sukha, baadh, toofan</li>
                <li>✓ Ola (hailstorm), landslide</li>
                <li>✓ Keede aur bimari</li>
                <li>✓ Prevented sowing (SI ka 25% tak)</li>
                <li>✓ Post-harvest loss (katayi ke 2 hafte tak, khet mein sukha rahi fasal)</li>
              </ul>
            </div>
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
              <p className="font-black text-red-800 dark:text-red-300 text-sm mb-2">Cover Nahi</p>
              <ul className="text-xs text-[var(--color-text-muted)] space-y-1">
                <li>✗ Jaan boojh kar kiya nuksan</li>
                <li>✗ Notified list se bahar ki crop</li>
                <li>✗ Deadline ke baad enrollment</li>
                <li>✗ War / nuclear jaise risks</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SH>Enrollment Kaise Karein? (Online + Offline)</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-3">
            <strong>Loan wale kisan:</strong> Agar aapne <Link href="/articles/KisanCreditCardOnlineApply2026" className="text-green-700 dark:text-green-400 underline font-medium">KCC</Link> ya crop loan liya hai toh bank enrollment khud kar deta hai. Kharif 2020 se scheme sabke liye <strong>voluntary</strong> hai, na lena ho toh enrollment ki cut-off date se <strong>7 din pehle</strong> bank branch mein ek simple declaration jama karna hota hai.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            <strong>Bina loan wale:</strong> Khud karna padega —
          </p>
          <StepList>
            <SI n={1}>pmfby.gov.in kholein ya nazdeeki CSC jaayein</SI>
            <SI n={2}>Form mein zameen aur fasal ki details bharein</SI>
            <SI n={3}>Aadhaar, Khatauni aur bank passbook lagayein</SI>
            <SI n={4}>Apne hisse ka premium jama karein</SI>
            <SI n={5}>Receipt sambhal kar rakhein, claim ke waqt yahi kaam aati hai</SI>
          </StepList>

          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-700 rounded-xl">
            <p className="text-sm font-bold text-green-800 dark:text-green-300 mb-2">
              Abhi Enroll Karo
            </p>
            <p className="text-xs text-green-700 dark:text-green-400 mb-3">
              Button dabate hi 10-second countdown ke baad official portal khul jaayega.
            </p>
            <OfficialLinkButton
              title="PMFBY Official Portal"
              message="PMFBY portal khulne wala hai. Thoda wait karo..."
              url="https://pmfby.gov.in"
              infoNote="Thoda wait karo. Official PMFBY portal khulne wala hai."
              className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Yahan Click Karo → PMFBY Portal Khulega
            </OfficialLinkButton>
          </div>

          <DB>
            <strong>Last Date:</strong> PMFBY ki cut-off date har state, season aur crop ke liye alag notify hoti hai. Koi ek all-India tareekh nahi hoti. Kharif mein kai states ki window July ke aakhir tak rehti hai, lekin <strong>aapke zile ke liye sahi date sirf apne rajya ki season notification ya pmfby.gov.in par hi confirm hoti hai</strong>. Date nikal gayi toh us season ka cover nahi milega, isliye enrollment aakhri din par mat chhodein.
          </DB>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            Rabi 2026-27 ki do misalein samajh lein. <strong>Odisha</strong> mein enrollment ki aakhri tareekh <strong>15 December 2026</strong> hai — 5 acre tak bima muft hai (sirf ₹1 per plot bank verification ke liye), nau notified fasal hain (dhaan, aalu, pyaaz, moong, urad, sarso, moongphali, ganna, surajmukhi), aur Aadhaar ke saath AgriStack Farmer ID zaroori hai; loanee kisan PACS, LAMPCS ya bank branch se enroll honge, sharecropper aur bataidar bhi eligible hain. <strong>Andhra Pradesh</strong> mein window 1 October se 15 December 2026 tak hai, sirf chawal (rice) ke liye 31 December — aur wahan 2026-27 ke liye valid Farmer ID enrollment ki shart hai. Isiliye kisi ek tareekh ko poore desh ki last date samajhna galat hoga — apne rajya ki notification hi final hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://agri.odisha.gov.in/sites/default/files/2026-11/12167_1.pdf">Odisha Cooperation Department letter, November 2026</Src>; <Src href="https://pragativadi.com/pmfby-rabi-2026-27-odisha-free-crop-insurance-registration-till-dec-15/">Pragativadi, 12/11/2026</Src>; Andhra Pradesh G.O.MS. 06/07/2026, goir.ap.gov.in)
            </span>
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            December ke beech wali bheed bhi samajh lein, kyunki <strong>15 December 2026</strong> kai jagah ek saath aa raha hai. <strong>Maharashtra</strong> mein 3 July 2026 ke Agriculture Department GR ke hisaab se irrigated gehun, chana, Rabi pyaaz aur Rabi makka ki aakhri tareekh 15 December hai; Rabi jowar ki date 30 November ko hi nikal chuki, jabki summer dhaan aur summer moongphali 31 March 2027 tak khule hain. <strong>West Bengal</strong> mein sarso, masur aur Rabi makka ke liye pehle 30 November thi, phir 2 December ki revised notification se 15 December tak badha di gayi — ye extension har fasal par nahi, sirf inhi teen par hai. <strong>Himachal Pradesh</strong> mein Rabi gehun ka bima bhi 15 December tak hai, premium ₹900 per hectare aur sum insured ₹60,000 per hectare bataya gaya hai. Apni fasal in liston mein hai ya nahi, ye pmfby.gov.in ya zile ke krishi daftar se confirm karke hi aage badhein; premium ka andaza pehle <Link href="/calculator/pmfby-premium" className="underline text-green-700 dark:text-green-400">Fasal Bima Premium Calculator</Link> par laga lena kaam aasan kar deta hai.{' '}
            <span className="text-xs">
              (Source: Maharashtra Agriculture Department GR, 03/07/2026, krishi.maharashtra.gov.in; <Src href="https://www.millenniumpost.in/bengal/bengal-extends-crop-insurance-deadline-by-15-days-685454">Millennium Post, 02/12/2026</Src>, West Bengal revised notification; <Src href="https://eng.ruralvoice.in/state/himachal-farmers-can-insure-rabi-wheat-crop-by-december-15.html">Rural Voice / PTI, 02/12/2026</Src>, Himachal Agriculture Department notification hpagriculture.com par)
            </span>
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            Har season "last date extend ho gayi" wali afwaahein WhatsApp par udti hain. Kabhi-kabhi states sach mein window badhati hain, lekin uski confirmation sirf pmfby.gov.in ya state agriculture department ki notification se hoti hai. Forward par bharosa karke date nikal jaane se accha hai pehle hi enroll kar lena.
          </p>
        </section>

        <section className="mb-8">
          <SH>Bihar Aur West Bengal Mein Kya Badla?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Do rajya, jo pehle scheme se bahar the, wapas aa rahe hain — aur Bihar ke liye ye is Rabi season ki sabse badi khabar hai. Wahan ab tak fasal nuksan par rajya ki apni <strong>Bihar State Crop Assistance Scheme</strong> se madad milti thi, jisme premium nahi bharna padta tha. Rabi 2026-27 se uski jagah <strong>PMFBY</strong> lega: ab cover premium-based hoga, Rabi fasal par aapka hissa sum insured ka <strong>1.5%</strong>, aur baaki premium kendra aur rajya sarkar milkar bharenge. Enrollment ki window <strong>15 November 2026 se 15 January 2027</strong> tak khuli hai — 15 November se shuru ho chuki hai. West Bengal isse pehle hi <strong>Kharif 2026 se scheme mein wapas</strong> aa chuka hai. Kharif 2026 mein PMFBY kul <strong>25 rajyon aur kendra shasit pradeshon</strong> mein chal rahi hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://www.uniindia.com/east-india/agriculture-bihar-pmfby-minister/245349">UNI, 14/11/2026</Src>; <Src href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9735_20260829_18493301.pdf">PIB, 29/08/2026</Src>)
            </span>
          </p>

          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Rajya</th>
                  <th className="p-3 text-left">Season</th>
                  <th className="p-3 text-left">Window / Haal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[var(--color-card)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">Bihar</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Rabi 2026-27</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">15 Nov 2026 – 15 Jan 2027; State Crop Assistance Scheme ki jagah PMFBY</td>
                </tr>
                <tr className="bg-[var(--color-bg-alt)]">
                  <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">West Bengal</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Kharif 2026 se</td>
                  <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">Scheme mein wapas; Kharif 2026 se enrollment chal raha hai</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Ek farq dhyan mein rakhein: is baar Bihar ke saath Rajasthan ki window bhi <strong>15 January 2027</strong> tak khuli hai — Rajasthan ne apni 31 December wali tareekh badhai hai, jabki zyadatar rajyon mein Rabi enrollment 31 December tak band ho gaya. Apne rajya ki date ke liye sirf uski apni season notification ya pmfby.gov.in hi final hai — kisi aur rajya ki tareekh apne par lagu mat samajhiye.
          </p>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pmfby-crop-insurance-2026/status-check.webp"
            alt="PMFBY application status check online, enrollment verification portal"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Enrollment status 2 minute mein online check ho jaata hai
          </p>
        </div>

        <section className="mb-8">
          <SH>Enrollment Hua Ya Nahi. Aise Confirm Karein</SH>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Premium kat gaya lekin pata nahi system mein registration hua ya nahi? Do minute ka kaam hai:
          </p>
          <StepList>
            <SI n={1}><strong>pmfby.gov.in</strong> par "Application Status" section kholein</SI>
            <SI n={2}>Receipt/policy number ya Aadhaar number daalein</SI>
            <SI n={3}>State, district aur season chunein</SI>
            <SI n={4}>Table mein policy number, premium paid aur coverage amount dikh jaayega</SI>
          </StepList>
          <WB>
            "Not Found" dikhe toh enrollment adhura hai ya bank ne data submit nahi kiya. Deadline nikalne se pehle, usi din branch se confirm karwayein.
          </WB>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            Ek baat saaf rahe: PMFBY ki koi central beneficiary list ya gaon-wise naam ki PDF nahi nikalti. Aapka status sirf aapke apne application ya policy number se dikhta hai — kisi list mein naam dhoondhne ke chakkar mein waqt mat gawayein. Gaon notified hai ya nahi, ye portal ke Reports/dashboard section mein dekha ja sakta hai — naam ki list wahan bhi nahi milti, sirf coverage.
          </p>
        </section>

        <section className="mb-8">
          <SH>Application Wapas Aayi Ya Reject Hui? Quality Check Ka Naya Niyam</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Enrollment kar liya, premium bhi kat gaya — phir bhi application wapas aa sakti hai. Har application NCIP par mandatory quality check se guzarti hai: zameen ka haq (insurable interest), malikana ya bataidar ka saboot, bima wala area asal parcel se zyada to nahi, bimi fasal wahi jo boyi gayi, aur naam Aadhaar se milta hai ya nahi. Koi ek cheez bhi gadbad nikli to application aage nahi badhti.
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Kami nikle to insurer application ko usi channel par wapas bhej deta hai jahan se aayi thi — CSC, bank ya intermediary. Kagaz poora karke dobara bhej dein to approve ho jaati hai; na ho to reject. Isme kisan ki taraf se koi jurmana nahi lagta, aur insurer apni marzi se reject nahi kar sakta — NCIP ke zariye State Government ki manzoori ke baad hi rejection hoti hai. Poori jaanch ki zyada se zyada time-limit cut-off date se 60 din hai; cut-off aam taur par Kharif mein 31 July aur Rabi mein 31 December ke aas-paas hoti hai — lekin aapke rajya ki asal tareekh uski apni notification se hi tay hoti hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://www.pib.gov.in/newsite/erelcontent.aspx?relid=279690&reg=3&lang=2">PIB, Lok Sabha written reply, release ID 279690</Src>)
            </span>
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Reject hone par appeal ka rasta bhi likha hai. Pehle Krishi Rakshak Portal aur Helpline 14447, phir taluk, tehsil ya zila krishi adhikari, aur uske baad District Level Grievance Redressal Committee. KRPH 24×7 chalti hai, 500 se zyada executives, 10 jagah se — uske upar State Grievance Redressal Committee hai, aur zila aur rajya ki monitoring committees DM aur Principal Secretary (Agriculture) ke neeche kaam karti hain.
          </p>
        </section>

        <section className="mb-8">
          <SH>Fasal Kharab Ho Gayi. Claim Kaise Milega?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ghabraane ki zaroorat nahi, bas time par ye steps follow karein:
          </p>
          <StepList>
            <SI n={1}><strong>72 ghante ke andar</strong> nuksan report karein, 14447 par call, Crop Insurance app, CSC ya bank branch se</SI>
            <SI n={2}>Damaged fasal ki <strong>photos</strong> le lein (app se geotagged ho toh aur behtar)</SI>
            <SI n={3}>Likhit complaint dein aur Patwari se <strong>loss certificate</strong> banwayein</SI>
            <SI n={4}>Claim form bank ya insurance company mein jama karein</SI>
            <SI n={5}>Survey aur verification ke baad paisa <strong>seedha account mein</strong> aata hai</SI>
          </StepList>
          <DB>
            <strong>Sabse zaroori:</strong> nuksan ki soochna dene ki window <strong>72 ghante</strong> ki hai. Yeh scheme ki apni shart hai, aur revised framework mein Crop Insurance App par <strong>geo-tagged photo</strong> ke saath report karna kaha gaya hai. KRPH 14447 aur Crop Insurance app dono phone mein pehle se save rakhein.{' '}
            <span className="text-xs">
              (Source: <Src href="https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2023/Jan/1st/English/files/basic-html/page31.html">PIB</Src>)
            </span>
          </DB>
        </section>

        <div className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
          <Image
            src="/images/articles/pmfby-crop-insurance-2026/payment-received.webp"
            alt="PMFBY claim payment received in bank account — successful compensation"
            width={1200}
            height={630}
            className="w-full object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
            Claim approve hone par paisa seedha bank account mein
          </p>
        </div>

        <section className="mb-8">
          <SH>Premium Ka Hisaab Khud Kaise Lagayein?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Formula seedha hai. Sum insured × crop type ka rate:
          </p>

          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Crop Type</th>
                  <th className="p-3 text-left">Premium Rate</th>
                  <th className="p-3 text-left">Example (₹50,000)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Kharif (Dhaan, Maize)', '2%', '₹1,000'],
                  ['Rabi (Gehun, Chana)', '1.5%', '₹750'],
                  ['Horticulture (Sabzi, Phal)', '5%', '₹2,500'],
                  ['Commercial Crops', '5%', '₹2,500'],
                ].map(([crop, rate, example], i) => (
                  <tr key={crop} className={i % 2 === 0 ? 'bg-[var(--color-card)]' : 'bg-[var(--color-bg-alt)]'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">{crop}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-green-600 dark:text-green-400 font-bold">{rate}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Yaad rahe, ye sirf kisan ka hissa hai. Actual (actuarial) rate isse kaafi zyada hota hai. Bacha hua premium subsidy ke roop mein kendra aur rajya sarkar milkar bharti hain (aam taur par 50:50). North-Eastern states ke liye 2020 ke revamp ke baad kendra ka subsidy hissa badha kar <strong>90%</strong> kar diya gaya tha (state 10%). Dhyan dein, isse <em>kisan</em> ka apna 2% / 1.5% / 5% hissa maaf nahi hota; ye sirf sarkari subsidy ka batwara hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2023/Jan/1st/English/files/basic-html/page31.html">New India Samachar / PIB</Src>)
            </span>
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            Sum Insured kitna hoga, ye aap tay nahi karte, har district mein crop ke hisaab se <strong>scale of finance</strong> notify hoti hai (per hectare value). Isliye padosi district ke kisan ka figure aapse alag ho sakta hai, aur ye koi galti nahi hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Muawze Ki Rakam Ka Formula Kya Hai?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Bahut kisano ko lagta hai ki nuksan hua toh poora sum insured milega, aisa nahi hai. Widespread nuksan (sukha, kam baarish) mein hisaab <strong>yield ke aadhar par</strong> hota hai. Har area ke liye ek <strong>threshold yield</strong> tay hoti hai. Pichle saalon ki average paidawar ke aadhar par. Us season crop cutting experiments (CCE) se actual yield naapi jaati hai.
          </p>

          <IB>
            <strong>Formula:</strong> Muawza = (Threshold Yield − Actual Yield) ÷ Threshold Yield × Sum Insured. Maan lijiye threshold 20 quintal/hectare hai, is saal sirf 12 quintal nikli, aur SI ₹50,000 hai. Toh (20−12)÷20 × 50,000 = <strong>₹20,000</strong> milenge.
          </IB>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ola ya baadh jaise localized nuksan mein aapke khet ka <strong>individual survey</strong> hota hai, aur muawza usi assessment par milta hai. Ab technology ka istemaal bhi badh raha hai, <strong>YES-TECH</strong> (technology-based yield estimation) aur <strong>CROPIC</strong> app, jo geo-tagged photos se fasal ki haalat aur nuksan aankta hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://agritimes.co.in/crops/fight-against-desert-locusts-will-take-time-says-fao-chief/cropic-app-brings-real-time-crop-loss-assessment-under-pmfby/">CROPIC, Ministry of Agriculture briefing</Src>)
            </span>
          </p>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Do aur situations mein bhi paisa milta hai jo kam log jaante hain:
          </p>

          <ul className="list-disc list-inside text-sm text-[var(--color-text-muted)] space-y-2">
            <li><strong>Prevented sowing:</strong> Baarish hi nahi hui aur bijai nahi kar paaye (jabki kharcha ho chuka tha). Sum insured ka <strong>25% tak</strong> milta hai, aur policy wahin band ho jaati hai.</li>
            <li><strong>Mid-season adversity:</strong> Jab kisi widespread calamity ya kharab season ki wajah se ummeed ho ki paidawar normal yield ke <strong>50% se bhi kam</strong> rahegi. To turant relief ke roop mein sambhavit claim ka ek hissa pehle dilwaya ja sakta hai. Ye add-on cover bhi state ke notify karne par hi lagoo hota hai.</li>
          </ul>
        </section>

        <section className="mb-8">
          <SH>Report Ke Baad Kya Hota Hai? (Timeline)</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Report karne ke baad ka process aksar kisano ko blackbox lagta hai. Mota-moti stage-wise safar aisa hota hai. Lekin har stage ki exact time-limit PMFBY Operational Guidelines aur aapke state ki season notification mein tay hoti hai, isliye number yaad rakhne ki bajaye apna reference number rakhein aur portal par status dekhte rahein:
          </p>

          <div className="overflow-x-auto my-4 rounded-xl border border-[var(--color-border)] shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="p-3 text-left">Stage</th>
                  <th className="p-3 text-left">Kya hota hai</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['1. Kisan dwara nuksan ki soochna', 'Nuksan ke 72 ghante ke andar. Crop Insurance App (geo-tagged photo), KRPH 14447, CSC ya bank'],
                  ['2. Insurance company ka acknowledgement', 'Complaint/docket number milta hai. Ise sambhal kar rakhein'],
                  ['3. Khet ka survey / loss assessment', 'Localized nuksan par company ka surveyor khet par aata hai'],
                  ['4. Yield data (CCE) state se', 'Widespread nuksan par season ke CCE results ka intezaar'],
                  ['5. Claim calculation aur approval', 'Yield data + premium subsidy aane ke baad'],
                  ['6. Account mein payout', 'Seedha Aadhaar-linked bank account mein (DBT)'],
                ].map(([stage, time], i) => (
                  <tr key={stage} className={i % 2 === 0 ? 'bg-[var(--color-card)]' : 'bg-[var(--color-bg-alt)]'}>
                    <td className="p-3 border-b border-[var(--color-border)] font-medium text-xs text-[var(--color-text)]">{stage}</td>
                    <td className="p-3 border-b border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Practice mein payout aane mein kaafi mahine lag sakte hain. CCE data aur state ki premium subsidy time par na aane par process ruk jaata hai. Isliye der ho toh chup baithne ki bajaye shikayat register karein, jiska tareeka neeche hai.
          </p>
        </section>

        <section className="mb-8">
          <SH>Paisa Atak Jaaye Toh Shikayat Kahan Karein?</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Seedhi si escalation ladder hai. Neeche se upar chalein:
          </p>

          <StepList>
            <SI n={1}><strong>Portal par grievance:</strong> pmfby.gov.in ke grievance section mein application number ke saath complaint register karein — tracking number zaroor note karein</SI>
            <SI n={2}><strong>Insurance company ka district office:</strong> apni company ka contact portal ke "Insurance Company Contacts" mein milega, tracking number ke saath likhit follow-up karein</SI>
            <SI n={3}><strong>District Agriculture Officer:</strong> zila star par DLMC (District Level Monitoring Committee) scheme ki nigrani karti hai. Yahan likhit shikayat ka jawab dena unki zimmedari hai</SI>
          </StepList>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-3">
            Har stage par kagaz ka record rakhein, call ki date, complaint number, kis afsar se baat hui. Yehi record aage kaam aata hai. Grievance ke liye kendra sarkar ne <strong>Krishi Rakshak Portal aur Helpline (KRPH), 14447</strong> shuru ki hai, jo insurance companies ke database se juda hai aur multilingual support deta hai. Application reject hone ki surat mein shikayat ki seedhi alag hai — KRPH 14447 se shuru karke DGRC tak; uska tareeka upar 'Quality Check' wale hisse mein diya hai.{' '}
            <span className="text-xs">
              (Source: <Src href="https://pwonlyias.com/current-affairs/pradhan-mantri-fasal-bima-yojana/">KRPH launch, Ministry of Agriculture &amp; Farmers Welfare</Src>)
            </span>
          </p>
        </section>

        <section className="mb-8">
          <SH>Paanch Chooken Jo Claim Dubo Deti Hain</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Field mein claim rejection ke jo case sabse zyada dikhte hain, unmein technical kami kam aur ye aadatein zyada zimmedar hoti hain:
          </p>

          <ul className="list-disc list-inside text-sm text-[var(--color-text-muted)] space-y-2">
            <li><strong>Report mein deri</strong>, 72 ghante ki window nikal jaana. Sabse badi wajah, aur iska koi ilaj nahi.</li>
            <li><strong>Sirf phone par bata dena</strong>, call ke baad likhit complaint bhi zaroori hai. Bina written record ke baad mein "soochna nahi mili" kehna aasan ho jaata hai.</li>
            <li><strong>Receipt kho dena</strong>, non-loanee kisan ke paas premium receipt hi enrollment ka saboot hai. Photo kheech kar phone mein bhi rakhein.</li>
            <li><strong>Galat khasra/survey number</strong> enrollment ke waqt jo number register hua, claim usi zameen par milega. Pehle hi mila lein.</li>
            <li><strong>Notified crop ka dhyan na rakhna</strong>, jo crop aapke area mein notified nahi hai, uska premium bhar bhi diya toh cover nahi milega. Bijai se pehle CSC ya agriculture office se notified list poochh lein.</li>
          </ul>
        </section>

        <section className="mb-8">
          <SH>Kagaz-Pattar Jo Pehle Se Taiyar Rakhne Hain</SH>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
            Ye sab pehle se jama rakhein taaki CSC ke chakkar na lagane padein:
          </p>

          <ul className="list-disc list-inside text-sm text-[var(--color-text-muted)] space-y-2 mb-4">
            <li>Aadhaar Card</li>
            <li>Bank passbook (Aadhaar-linked account)</li>
            <li>Khatauni / land records + Khasra number</li>
            <li>Registered mobile number</li>
            <li>Passport size photo</li>
            <li>Bataidari ho toh landowner ka NOC ya lease agreement</li>
          </ul>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Zameen ke records digital hone ka kaam <Link href="/articles/AgriStackKyaHai2026" className="text-green-700 dark:text-green-400 underline font-medium">AgriStack Farmer ID</Link> se juda hai. Jinke records wahan updated hain, unka enrollment aur claim dono smooth rehta hai. Aur agar aapko samajh nahi aa raha ki kheti ke liye paisa kahan se aur kis rate par milega, toh <Link href="/articles/KisanRinKahaSeLe2026" className="text-green-700 dark:text-green-400 underline font-medium">kisan rin ke sabhi options ki guide</Link> pehle padh lein, bima aur loan dono ek hi planning ka hissa hain.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-black text-[var(--color-text)] mb-4 pb-2 border-b-2 border-[var(--color-border)]">
            Fasal Bima Se Jude Sawaal-Jawab
          </h2>
          <FAQBlock faqs={FAQS_DATA} caption="PMFBY FAQ 2026" />
        </section>

        <div className="my-8 p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-400 dark:border-green-700 rounded-2xl">
          <h3 className="font-black text-green-800 dark:text-green-300 text-lg mb-3">Claim 72 Ghante Ki Ghadi Par Tikta Hai</h3>
          <p className="text-sm text-green-800 dark:text-green-300 leading-relaxed">
            Premium bhar dena aadha kaam hai. Zyadatar claim isliye atakte hain ki nuksan ki soochna 72 ghante
            ke andar nahi di gayi, der hone par survey tak khet ki haalat badal jaati hai aur saboot kamzor
            pad jaata hai. Isliye premium receipt, 14447 aur Crop Insurance app. Teeno pehle se phone mein
            rakhein, taaki barbaadi wale din dhoondhna na pade. Claim already file ho chuka hai aur paisa
            atka hai? Uske liye alag guide hai —{' '}
            <Link href="/yojana/fasal-bima-claim-status-check" className="underline font-bold">claim status
            check aur complaint ka poora rasta</Link>.
          </p>
        </div>

        <div className="my-6 p-5 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 dark:border-blue-700 border-l-[6px] rounded-xl">
          <h3 className="text-base font-black text-blue-800 dark:text-blue-300 mb-2">
            PMFBY Official Portal
          </h3>
          <p className="text-xs text-blue-700 dark:text-blue-400 mb-3">
            Enrollment, status check aur claim. Teeno kaam isi ek portal se. 10 second baad khulega.
          </p>
          <OfficialLinkButton
            title="PMFBY Official Portal"
            message="PMFBY portal khulne wala hai. Thoda wait karo..."
            url="https://pmfby.gov.in"
            infoNote="Thoda wait karo. Official PMFBY portal khulne wala hai."
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Yahan Click Karo → PMFBY Portal Khulega
          </OfficialLinkButton>
        </div>

        <section className="my-8 p-5 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl">
          <h2 className="text-base font-black text-[var(--color-text)] mb-3">Sources / Official References</h2>
          <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-3">
            Is guide ke scheme-related tathya neeche diye gaye sarkari portal aur official announcements par aadharit hain. Premium rates, cut-off dates aur add-on covers har season aur har rajya ke liye alag notify hote hain. Apna faisla lene se pehle hamesha official portal ya apne agriculture office se confirm karein.
          </p>
          <ul className="text-xs text-[var(--color-text-muted)] space-y-2 list-disc list-inside">
            <li>
              <Src href="https://pmfby.gov.in">PMFBY — National Crop Insurance Portal (pmfby.gov.in)</Src>, enrollment, application status, grievance aur insurance company contacts
            </li>
            <li>
              <Src href="https://agriwelfare.gov.in">Ministry of Agriculture &amp; Farmers Welfare (agriwelfare.gov.in)</Src>. PMFBY Operational Guidelines aur scheme notifications
            </li>
            <li>
              <Src href="https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2023/Jan/1st/English/files/basic-html/page31.html">PIB / New India Samachar</Src>, 2020 revamp, 72-ghante intimation aur North-East subsidy sharing
            </li>
            <li>
              <Src href="https://www.uniindia.com/east-india/agriculture-bihar-pmfby-minister/245349">UNI India, 14/11/2026</Src>, Bihar Rabi 2026-27 enrollment window (15 Nov 2026 – 15 Jan 2027) aur Bihar State Crop Assistance Scheme ki jagah PMFBY
            </li>
            <li>
              <Src href="https://www.abplive.com/agriculture/rajasthan-pm-fasal-bima-yojana-deadline-extended-till-januray-15-2027-3234488">ABP Live, 01/01/2027</Src>, Rajasthan Rabi 2026-27 PMFBY aakhri tareekh 31 Dec 2026 se badha kar 15 Jan 2027, gair-rini kisan ke liye ₹10 stamp paper par notary swaghoshna patra ka vikalp
            </li>
            <li>
              <Src href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9735_20260829_18493301.pdf">PIB / Ministry of Agriculture &amp; Farmers Welfare, 29/08/2026</Src>, West Bengal Kharif 2026 se wapas, Bihar Rabi 2026-27 se, Kharif 2026 mein 25 rajya/UT
            </li>
            <li>
              <Src href="https://www.pib.gov.in/newsite/erelcontent.aspx?relid=279690&reg=3&lang=2">PIB, Lok Sabha written reply (release ID 279690)</Src>, NCIP mandatory quality check, 60-day timeline, KRPH 14447 appeal, DGRC/SGRC, rejection par kisan par koi jurmana nahi
            </li>
            <li>
              <Src href="https://ddindia.co.in/2026/08/pm-fasal-bima-yojana-a-decade-of-protecting-farmers-against-crop-risks/">DD India, August 2026</Src>, Kharif 2026 enrollment (241.38 lakh kisan / 278.12 lakh hectare, 27 Aug 2026), cumulative claims (92.46 crore applications, 26.33 crore claims, ₹2.06 lakh crore), ₹12,200 crore Budget 2026-27
            </li>
            <li>
              <Src href="https://agri.odisha.gov.in/sites/default/files/2026-11/12167_1.pdf">Odisha Cooperation Department letter (agri.odisha.gov.in, November 2026)</Src>, Rabi 2026-27 enrollment 15 December 2026 tak, 5 acre tak muft bima, 9 notified crops, sharecroppers eligible
            </li>
            <li>
              Andhra Pradesh G.O.MS. dated 06/07/2026 (goir.ap.gov.in), Rabi 2026-27 enrollment 1 October–15 December 2026 (rice 31 December), Farmer ID mandatory for 2026-27 enrolment
            </li>
            <li>
              <Src href="https://www.newindianexpress.com/states/odisha/2025/Nov/19/pmfby-to-cover-crop-loss-by-animal-attack-inundation">Revised framework (Nov 2025)</Src>, wild animal attack add-on cover aur paddy inundation ki wapsi, Kharif 2026 se
            </li>
            <li>
              <Src href="https://agritimes.co.in/crops/fight-against-desert-locusts-will-take-time-says-fao-chief/cropic-app-brings-real-time-crop-loss-assessment-under-pmfby/">CROPIC aur KRPH 14447</Src>, geo-tagged loss assessment aur grievance helpline
            </li>
          </ul>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mt-3">
            Last verified: {fmtDate(MODIFIED)}. KisanStatus ek independent information website hai. Hum koi sarkari vibhag ya insurance company nahi hain, aur na hi enrollment ya claim process karte hain.
          </p>
        </section>

        <CalcBanner
          title="Premium Calculate Karo"
          desc="Crop value daalo, premium jaano"
          primaryCta={{ href: '/calculator/crop-profit', label: 'Calculator →' }}
          secondaryCta={{ href: '/calculator', label: 'Utilities' }}
        />

        <RelatedArticles articles={RELATED} />
        <AuthorBox modified={MODIFIED} bioKey="PmfbyCropInsurance2026" />
        <BottomNav extraLinks={[
          { href: '/articles/PmKisanMasterGuide2026', l: 'Guide' },
          { href: '/articles/soil-health-card-complete-guide-2026', l: 'Soil' },
          { href: '/articles/KisanCreditCardOnlineApply2026', l: 'KCC' },
        ]} />
        <Disclaimer k="PmfbyCropInsurance2026" />
      </div>
    </>
  );
}
