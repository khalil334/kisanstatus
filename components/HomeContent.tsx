import Link from 'next/link';
import Image from 'next/image';
import { ARTICLES, getArticlesByFreshness, CATEGORIES } from '@/lib/articles-data';
import { getHindiArticlesByFreshness } from '@/lib/hindi-articles-data';
import { SITE_URL, AUTHOR_NAME } from '@/lib/site-config';
import SearchBar from './SearchBar';
import FaqItem from './FaqItem';

import { TOOLS, FAQS, IconArrowRight, IconBookOpen, IconCheck } from './home-data';

const TOP_ARTICLES_LIMIT = 6;

function ArticleImage({ image, emoji, title }: { image: string; emoji?: string; title: string }) {
  return (
    <div className="relative w-full overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0" style={{ aspectRatio: '16/9' }}>
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
          quality={72}
          loading="lazy"
          decoding="async"
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700" role="img" aria-label={title}>
          {emoji ? <span className="text-6xl" aria-hidden="true">{emoji}</span> : null}
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10 pointer-events-none" aria-hidden="true" />
      {emoji ? <span className="absolute bottom-3 left-4 text-2xl drop-shadow-lg z-20" aria-hidden="true">{emoji}</span> : null}
    </div>
  );
}

function ArticleCard({ article, showNewBadge = false }: { article: typeof ARTICLES[0]; showNewBadge?: boolean }) {
  const categoryInfo = CATEGORIES[article.category] as { name: string; nameHi: string; icon?: string } | undefined;
  const emoji = categoryInfo?.icon || '';
  const categoryName = categoryInfo?.nameHi || categoryInfo?.name || 'Article';

  return (
    <article className={`group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden flex flex-col no-underline h-full border transition-all duration-500 ease-out ${
      showNewBadge
        ? 'border-green-500/50 dark:border-green-600/50 shadow-xl shadow-green-500/10 hover:shadow-2xl hover:shadow-green-500/20'
        : 'border-gray-200/80 dark:border-gray-700/80 shadow-lg hover:shadow-2xl hover:shadow-gray-900/10 dark:hover:shadow-black/30'
    } hover:-translate-y-2`}>
      <Link href={`/articles/${article.slug}`} className="sr-only" aria-label={`Padhein: ${article.title}`}>
        {article.title}
      </Link>
      <div className="relative overflow-hidden">
        <ArticleImage image={article.ogImage || ''} emoji={emoji} title={article.title} />
        {showNewBadge && (
          <div className="absolute top-4 right-4 z-30">
            <span className="relative inline-flex items-center gap-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              <span className="relative flex h-2 w-2">
              </span>
              NEW
            </span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 text-green-700 dark:text-green-300 w-fit mb-4 border border-green-200/50 dark:border-green-700/50">
          {emoji ? <span className="text-base" aria-hidden="true">{emoji}</span> : null}
          <span>{categoryName}</span>
        </span>
        <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-snug group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors duration-300 mb-3 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2 flex-1 mb-5">
          {article.desc}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700/50">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{AUTHOR_NAME}</span>
          <Link href={`/articles/${article.slug}`} className="text-sm font-bold text-green-700 dark:text-green-400 group-hover:translate-x-2 transition-transform duration-300 inline-flex items-center gap-1.5" aria-label={`Padhein: ${article.title}`}>
            Padhein
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="py-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
      <div className="container-site mx-auto px-4">
        <ol className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400" itemScope itemType="https://schema.org/BreadcrumbList">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" className="hover:text-green-600 dark:hover:text-green-400 transition-colors font-medium" itemProp="item">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="item" content={SITE_URL}>
              <span className="text-gray-700 dark:text-gray-300 font-medium" itemProp="name">PM Kisan Status & Guides</span>
            </span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </div>
    </nav>
  );
}

export default function HomeContent() {
  const latestArticles = getArticlesByFreshness().slice(0, TOP_ARTICLES_LIMIT);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900" itemScope itemType="https://schema.org/WebPage">

      <Breadcrumb />

      <section className="relative bg-[#123524] dark:bg-[#0b2417] py-10 md:py-20 overflow-hidden" aria-labelledby="hero-heading">
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" aria-hidden="true" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" aria-hidden="true" />

        <div className="container-site mx-auto px-4 relative z-10">
          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full mb-6 border border-white/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
              Independent PM Kisan Guide Portal
            </div>

            <h1 id="hero-heading" className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              <span itemProp="headline">PM Kisan 25vi Kist, Status Check</span>{' '}
              <span className="block text-amber-200 text-2xl md:text-4xl lg:text-5xl mt-2">eKYC aur Beneficiary List — seedha jawab</span>
            </h1>

            <p className="text-lg md:text-xl text-white/95 leading-relaxed mb-8 max-w-2xl" itemProp="description">
              PM Kisan ki <strong className="text-white">24vi kist 30 October 2026</strong> ko aa chuki hai. 25vi kist Dec 2026–Mar 2027 ke period mein hai, official date abhi ghoshit nahi hui (21 Dec 2026 ko dobara check kiya). Yahan se apna beneficiary status
              check karein, eKYC poori karein, aur agar status mein{' '}
              <Link href="/articles/pm-kisan-fto-generated-ka-matlab-kya-hai" className="underline font-semibold text-white hover:text-green-200">
                FTO generated
              </Link>{' '}
              dikh raha hai to uska matlab samjhein. Sab tools free hain.
            </p>

            <SearchBar />

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-8 px-2">
              <Link href="/articles/hi/pm-kisan-25vi-kist" className="group inline-flex items-center justify-center gap-2.5 bg-white text-green-700 font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-xl w-full sm:w-auto">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                <span>25vi Kist Kab Aayegi?</span>
                <IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="https://pmkisan.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-green-950 font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl w-full sm:w-auto">
                <span>Sarkari Portal Par Status Dekhein ↗</span>
              </a>
              <Link href="/articles/PmKisanEkycOnline2026" className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 border-2 border-white/40 w-full sm:w-auto">
                <span>eKYC Kaise Karein</span>
              </Link>
              <Link href="/articles/PmKisanBeneficiaryList2026" className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 border-2 border-white/40 w-full sm:w-auto">
                <IconBookOpen className="w-6 h-6" />
                <span>Gaon Ki Beneficiary List</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-medium text-white">
              <span className="px-3.5 py-2 bg-white/15 border border-white/25 rounded-full flex items-center gap-1.5">
                <IconCheck className="w-3 h-3" />
                24vi kist: 9.34 Cr+ kisan parivaar
              </span>
              <span className="px-3.5 py-2 bg-white/15 border border-white/25 rounded-full flex items-center gap-1.5">
                <IconCheck className="w-3 h-3" />
                100% Free Tools
              </span>
              <span className="px-3.5 py-2 bg-white/15 border border-white/25 rounded-full flex items-center gap-1.5">
                <IconCheck className="w-3 h-3" />
                Aadhaar/OTP yahan kabhi nahi maanga jata
              </span>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#f7f3e8] dark:bg-gray-900 py-10 md:py-14" aria-labelledby="digital-cards-heading">
        <div className="container-site mx-auto px-4">
          <h2 id="digital-cards-heading" className="text-2xl md:text-3xl font-black text-[#123524] dark:text-white tracking-tight mb-2">Apna kaam chunein, card dabayein</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">Har card seedha sahi jagah le jata hai. Sarkari kaam sarkari portal par hoga, guide yahan milegi. Aadhaar ya OTP is site par kabhi mat daalna.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { href: 'https://pmkisan.gov.in/', ext: true, top: 'PM-KISAN · SARKARI PORTAL', title: 'Status Check', line: 'Know Your Status — registration number aur OTP se apni kist dekhein', foot: 'pmkisan.gov.in ↗', cls: 'bg-[#14532d] text-white' },
              { href: '/articles/PmKisanEkycOnline2026', ext: false, top: 'GUIDE · AASAAN HINDI', title: 'eKYC Kaise Karein', line: 'OTP, face authentication ya CSC — teeno tareeqe, jo aapke liye sahi ho', foot: 'Guide padhein →', cls: 'bg-[#b45309] text-white' },
              { href: '/articles/PmKisanBeneficiaryList2026', ext: false, top: 'GAON KI LIST', title: 'Beneficiary List', line: 'Rajya, jila, block, gaon chunein aur apna naam list mein dekhein', foot: 'Tareeqa dekhein →', cls: 'bg-[#1e40af] text-white' },
              { href: '/tools', ext: false, top: 'MUFT TOOLS · BINA NUMBER', title: 'Kisan Tools', line: 'Layak hain ya nahi, kist ka hisaab aur kist se pehle ki checklist', foot: 'Tools kholein →', cls: 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-[#14532d]/30' },
            ].map((c) => {
              const inner = (<>
                <div className="flex items-center justify-between mb-8"><span className="text-[11px] font-black tracking-widest opacity-80">{c.top}</span><span className="w-9 h-7 rounded-md bg-amber-300/90 border border-amber-500/50" aria-hidden="true" /></div>
                <h3 className="text-xl font-black mb-2 text-inherit">{c.title}</h3>
                <p className="text-sm leading-relaxed opacity-90 flex-1">{c.line}</p>
                <p className="mt-6 pt-4 border-t border-current text-sm font-bold tracking-wide">{c.foot}</p>
              </>);
              const cls = `group flex flex-col rounded-3xl p-6 min-h-[220px] shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ${c.cls}`;
              return c.ext
                ? <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                : <Link key={c.title} href={c.href} className={cls}>{inner}</Link>;
            })}
          </div>
          <div className="mt-8 rounded-3xl bg-white dark:bg-gray-800 border border-[#14532d]/15 p-6 md:p-8">
            <h3 className="font-black text-lg text-[#123524] dark:text-white mb-1">25vi kist se pehle ye teen tick hone chahiye</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">Status page par teeno ke saamne Yes dikhe to paisa rukne ki wajah aam taur par khatam ho jati hai.</p>
            <ol className="grid gap-4 md:grid-cols-3">
              {[
                ['1 · eKYC', 'OTP se ghar baithe, ya CSC par ungli ke nishan se. Bina eKYC kist nahi aati.'],
                ['2 · Zameen record', 'Land seeding Yes hona chahiye. No hai to patwari / rajya record sudharwana hoga.'],
                ['3 · Bank seeding', 'Aadhaar bank khate se juda ho aur DBT chalu ho, warna paisa wapas laut jata hai.'],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl bg-[#f7f3e8] dark:bg-gray-900 p-4">
                  <p className="font-black text-[#14532d] dark:text-green-400 mb-1">{t}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm font-semibold text-red-700 dark:text-red-400">Dhyaan dein: koi phone karke OTP, ATM PIN ya fees maange to woh dhokha hai. Sarkari helpline 155261 hai.</p>
          </div>
        </div>
      </section>

      <section className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900" aria-labelledby="abhi-ki-khabar">
        <div className="container-site mx-auto px-4 py-6">
          <h2 id="abhi-ki-khabar" className="text-sm font-black uppercase tracking-widest text-amber-800 dark:text-amber-300 mb-3">Abhi kaam ki khabar</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <Link href="/articles/PmfbyCropInsurance2026" className="rounded-2xl bg-white dark:bg-gray-800 border border-amber-200 dark:border-amber-900 p-4 hover:shadow-md transition-shadow">
              <p className="font-bold text-gray-900 dark:text-white">Fasal Bima ki aakhri tareekh qareeb hai</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Zyada tar rajyon mein aakhri tareekh 31 December hai, Bihar mein 15 January. Kuch rajyon mein kuch faslon ka enrollment 15 December ko band ho chuka hai.</p>
            </Link>
            <Link href="/articles/hi/pm-kisan-25vi-kist" className="rounded-2xl bg-white dark:bg-gray-800 border border-amber-200 dark:border-amber-900 p-4 hover:shadow-md transition-shadow">
              <p className="font-bold text-gray-900 dark:text-white">25vi kist ki tareekh abhi ghoshit nahi</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Jo tareekh social media par ghoom rahi hai woh andaza hai. Ghoshna se pehle eKYC, bank seeding aur zameen record — ye teen cheezein theek kar lena hi asal kaam hai.</p>
            </Link>
            <Link href="/tools" className="rounded-2xl bg-white dark:bg-gray-800 border border-amber-200 dark:border-amber-900 p-4 hover:shadow-md transition-shadow">
              <p className="font-bold text-gray-900 dark:text-white">Layak hain ya nahi, khud jaanch lein</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Paanch sawal, kist ka hisaab aur checklist — bina koi number daale.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700" aria-labelledby="trust-heading">
        <h2 id="trust-heading" className="sr-only">Trust Indicators</h2>
        <div className="container-site mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto">
            {[
              { value: '9.34 Cr+', label: '24vi Kist Paane Wale Parivaar' },
              { value: '₹6,000', label: 'Annual Benefit' },
              { value: '155261', label: 'Sarkari Helpline (PM Kisan)' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-black text-green-600 dark:text-green-400">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="max-w-3xl mx-auto text-center text-sm leading-relaxed text-gray-600 dark:text-gray-300 mt-8">
            Ye guides {AUTHOR_NAME} likhta hai aur jaankari pmkisan.gov.in, PIB aur rajya ki sarkari soochnaon se mila kar di jati hai.
            KisanStatus sarkari website nahi hai — status, eKYC ya registration ka asal kaam hamesha sarkari portal par hi karein.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white dark:bg-gray-900" aria-labelledby="tools-heading">
        <div className="container-site mx-auto px-4">
          <div className="text-center mb-14">
            <h2 id="tools-heading" className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
              Explore Kisan Tools
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base max-w-xl mx-auto">
              Har kisan ki zaroorat ke tools — PM Kisan status, KCC loan, tractor subsidy, EMI calculator sab ek jagah
            </p>
          </div>

          <Link
            href="/tools"
            className="group flex flex-col sm:flex-row sm:items-center gap-4 max-w-5xl mx-auto mb-6 rounded-3xl bg-green-700 dark:bg-green-800 text-white p-6 sm:p-8 hover:bg-green-800 dark:hover:bg-green-700 transition-colors shadow-lg"
          >
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-green-200 mb-2">Naya — bina Aadhaar maange</p>
              <h3 className="text-xl sm:text-2xl font-black mb-2">Pehle ye teen kaam nipta lein, phir kist ka intezaar aasan</h3>
              <p className="text-sm sm:text-base text-green-50 leading-relaxed max-w-2xl">
                Layak hain ya nahi, paanch sawalon mein andaza lag jayega. Ab tak kitna paisa aaya, uska hisaab bhi wahi hai, aur kist se pehle wali checklist tick karte jayein — eKYC, bank seeding, zameen ka record. Koi number, koi OTP yahan nahi maanga jata.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 shrink-0 bg-white text-green-800 font-bold text-sm px-5 py-3 rounded-full group-hover:gap-3 transition-all">
              Tools kholein <IconArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {TOOLS.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={i}
                  href={tool.href}
                  className={`group relative ${tool.bg} border-2 ${tool.border} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className={`w-12 h-12 ${tool.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {tool.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-green-600 dark:text-green-400 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                    Explore <IconArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800/50" aria-labelledby="hubs-heading">
        <div className="container-site mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="hubs-heading" className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
              Sabhi Sections Ek Nazar Mein
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base max-w-xl mx-auto">
              Calculators, pension yojana, state schemes aur Hindi guides, seedha sahi jagah pahunchein
            </p>
          </div>
          <nav aria-label="Site sections">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto mb-8">
              {[
                { href: '/calculator', title: 'Free Kisan Tools', desc: 'EMI, MSP, status — 7 free calculators' },
                { href: '/maandhan', title: 'PM Kisan Maandhan', desc: '₹3000 pension, registration se exit tak har guide' },
                { href: '/rajya-yojana/odisha-cm-kisan-status-check-2026', title: 'CM Kisan Odisha Status Check', desc: 'Odisha CM Kisan status, village wise list aur e-KYC guide' },
                { href: '/rajya-yojana', title: 'Rajya Yojana', desc: 'State-wise kisan schemes aur status check' },
                { href: '/articles/hi', title: 'हिंदी गाइड', desc: 'पीएम किसान, कर्ज माफी और मंडी भाव — आसान हिंदी में' },
              ].map((hub) => (
                <Link key={hub.href} href={hub.href} className="group bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-green-400 dark:hover:border-green-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">{hub.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{hub.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green-600 dark:text-green-400">
                    Dekho <IconArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto" aria-label="Calculators">
              {[
                { href: '/calculator/quick-status-check', label: 'PM Kisan Status Check' },
                { href: '/calculator/installment-tracker', label: 'Kist Tracker' },
                { href: '/calculator/pm-kisan-benefit', label: 'Benefit Calculator' },
                { href: '/calculator/kcc-loan-emi', label: 'KCC Loan EMI' },
                { href: '/calculator/msp-income', label: 'MSP Income' },
                { href: '/calculator/crop-profit', label: 'Crop Profit' },
                { href: '/calculator/pmfby-premium', label: 'PMFBY Premium' },
                { href: '/articles/PmKisanBeneficiaryList2026', label: 'Beneficiary List' },
                { href: '/articles/KisanCreditCardOnlineApply2026', label: 'KCC Apply' },
                { href: '/articles/soil-health-card-complete-guide-2026', label: 'Soil Health Card' },
              ].map((c) => (
                <Link key={c.href} href={c.href} className="inline-flex items-center gap-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:border-green-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  {c.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900" aria-labelledby="articles-heading">
        <div className="container-site mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/40 dark:to-emerald-900/40 text-green-800 dark:text-green-300 text-sm font-bold px-5 py-2.5 rounded-full mb-5 shadow-sm border border-green-200/50 dark:border-green-700/50">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
                <span>Latest Updates</span>
              </div>
              <h2 id="articles-heading" className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                Naye PM Kisan Articles
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">Latest guides aur updates Hindi mein</p>
            </div>
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg self-start md:self-auto">
              <span className="relative flex h-2 w-2">
              </span>
              {latestArticles.length} latest
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} showNewBadge />
            ))}
          </div>

          <div className="text-center mt-14">
            <Link href="/articles" className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-green-600/30 hover:shadow-2xl hover:shadow-green-600/40">
              <IconBookOpen className="w-5 h-5" />
              <span>Sabhi Articles Dekho</span>
              <IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50/60 dark:bg-amber-900/10" aria-labelledby="hindi-articles-heading" lang="hi">
        <div className="container-site mx-auto px-4">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/40 dark:to-orange-900/40 text-amber-800 dark:text-amber-300 text-sm font-bold px-5 py-2.5 rounded-full mb-5 shadow-sm border border-amber-200/50 dark:border-amber-700/50">
              <span aria-hidden="true">अ</span>
              <span>हिंदी गाइड</span>
            </div>
            <h2 id="hindi-articles-heading" className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
              हिंदी में योजना गाइड
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">पीएम किसान, कर्ज माफी, सब्सिडी और मंडी भाव, आसान हिंदी में</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getHindiArticlesByFreshness().slice(0, TOP_ARTICLES_LIMIT).map((a) => {
              const categoryInfo = CATEGORIES[a.category] as { name: string; nameHi: string; icon?: string } | undefined;
              const emoji = categoryInfo?.icon || '';
              const categoryName = categoryInfo?.nameHi || categoryInfo?.name || 'Guide';
              return (
                <article
                  key={a.slug}
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden flex flex-col no-underline h-full border border-amber-200/60 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:shadow-amber-900/10 dark:hover:shadow-black/30 hover:border-amber-400 dark:hover:border-amber-500 transition-all duration-500 ease-out hover:-translate-y-2"
                >
                  <Link href={`/articles/${a.slug}`} className="sr-only" aria-label={`पढ़ें: ${a.titleHi}`}>
                    {a.titleHi}
                  </Link>
                  <div className="relative overflow-hidden">
                    <ArticleImage image={a.ogImage || ''} emoji={emoji} title={a.titleHi} />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 text-amber-700 dark:text-amber-300 w-fit mb-4 border border-amber-200/50 dark:border-amber-700/50">
                      {emoji ? <span className="text-base" aria-hidden="true">{emoji}</span> : null}
                      <span>{categoryName}</span>
                    </span>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors duration-300 mb-3 line-clamp-2">
                      {a.titleHi}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2 flex-1 mb-5">{a.desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700/50">
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{AUTHOR_NAME}</span>
                      <Link href={`/articles/${a.slug}`} className="text-sm font-bold text-amber-700 dark:text-amber-400 group-hover:translate-x-2 transition-transform duration-300 inline-flex items-center gap-1.5" aria-label={`पढ़ें: ${a.titleHi}`}>
                        पढ़ें
                        <IconArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <Link href="/articles/hi" className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-amber-600/30 hover:shadow-2xl hover:shadow-amber-600/40">
              <IconBookOpen className="w-5 h-5" />
              <span>सभी हिंदी गाइड देखें</span>
              <IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800/50" aria-labelledby="faq-heading">
        <div className="container-site mx-auto px-4 max-w-3xl">
          <div className="text-center mb-14">
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
              PM Kisan FAQs
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Sabse zyada puche jaane wale sawal — PM Kisan status, eKYC, loan, subsidy
            </p>
          </div>

          <div>
            {FAQS.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} index={index} />
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: FAQS.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
              }),
            }}
          />
        </div>
      </section>

    </div>
  );
}
