import Link from 'next/link';
import Image from 'next/image';
import type { HindiArticle } from '@/lib/hindi-articles-data';
import { buildFaqSchema } from '@/lib/faq-schema';

const FAQS = [
  {
    q: 'फार्मर आईडी बनवाने के पैसे लगते हैं?',
    a: 'Online खुद करें तो बिल्कुल free। CSC पर कराएं तो service charge लग सकता है। कोई "जल्दी बनवा दूंगा" कहकर मोटी रकम मांगे तो वो fraud है. Process सबके लिए एक जैसी है।',
  },
  {
    q: 'क्या फार्मर आईडी PM Kisan के लिए जरूरी है?',
    a: 'यहां अफवाह और सरकारी बात अलग-अलग रखिए। December 2026 तक कोई official घोषणा नहीं मिली कि Farmer ID न होने पर PM Kisan की आने वाली किस्त रोक दी जाएगी, और अगली किस्त की तारीख भी घोषित नहीं है। हां, नई registration, फसल बीमा और KCC जैसे कामों में कई जगह Farmer ID मांगी जाने लगी है, इसलिए बनवा लेना समझदारी है — पर डर के मारे किसी बिचौलिये को पैसे मत दीजिए। अपने राज्य का ताजा नियम कृषि विभाग से confirm करें, और किस्त की स्थिति pmkisan.gov.in पर ही देखें।',
  },
  {
    q: 'जमीन पिता के नाम है, मेरी आईडी बनेगी?',
    a: 'Farmer ID land record से link होती है। जमीन जिसके नाम है, आईडी उसी की बनेगी। आप खेती करते हैं लेकिन record पिता के नाम है, तो या तो उनकी आईडी बनवाएं, या record में नाम transfer/वरासत के बाद अपनी।',
  },
  {
    q: 'किरायेदार (tenant) किसान का क्या?',
    a: 'कुछ राज्यों में valid lease agreement के साथ tenant farmer भी register हो सकते हैं। यह राज्य के rules पर निर्भर है. अपने राज्य के portal या कृषि office से पूछें।',
  },
  {
    q: 'Registration के बाद ID कितने दिन में मिलती है?',
    a: 'Aadhaar OTP से verification तुरंत होता है, लेकिन land record की जांच में समय लगता है. कुछ दिनों से कुछ हफ्तों तक। Status portal पर "Check Enrollment Status" से देख सकते हैं।',
  },
  {
    q: 'आधार से नंबर लिंक नहीं है तो Farmer ID कैसे बनेगी?',
    a: 'तब OTP नहीं आएगा और online registration अटक जाएगी। पहले आधार केंद्र जाकर mobile number link/update कराएं, या CSC पर biometric से registration कराएं।',
  },
  {
    q: 'ID Card कहां से download होगा?',
    a: 'Registration approve होने के बाद अपने राज्य के AgriStack portal पर login करें, profile में Farmer ID दिखेगी और card PDF में download हो जाता है। Print कराकर रखना अच्छा रहता है।',
  },
  {
    q: 'जमीन दो जिलों में है. क्या दो Farmer ID बनेंगी?',
    a: 'नहीं एक किसान, एक Farmer ID। Registration के समय अपनी सारी जमीनों के खसरा नंबर एक ही profile में जोड़े जाते हैं। अलग-अलग राज्यों में जमीन हो तो मामला थोड़ा पेचीदा है. रजिस्ट्री राज्य-स्तर पर बनती है; ऐसे में अपने मुख्य निवास वाले राज्य से शुरू करें और दूसरे राज्य के नियम वहां के कृषि विभाग से पूछें।',
  },
  {
    q: 'महिला किसान के नाम जमीन है. क्या उनकी अलग ID बनेगी?',
    a: 'बिल्कुल. जमीन जिसके नाम, ID उसी की। बल्कि घर की महिला के नाम record है तो उनकी ID जरूर बनवाएं. कई योजनाओं में महिला किसानों के लिए अलग प्रावधान/प्राथमिकता होती है, और ID के बिना वह हक छूट सकता है। Process में कोई फर्क नहीं. आधार, OTP, land record।',
  },
  {
    q: 'Joint खाते की जमीन (कई हिस्सेदार) में क्या होगा?',
    a: 'खतौनी में जितने नाम दर्ज हैं, हर हिस्सेदार अपने हिस्से के साथ अपनी अलग Farmer ID बनवा सकता है। Registration के समय portal खसरे में आपका नाम और हिस्सा मिलाता है। दिक्कत तब आती है जब विरासत के बाद नाम record में चढ़े ही नहीं. पहले नामांतरण कराएं।',
  },
  {
    q: 'क्या मोबाइल से खुद Farmer ID बना सकते हैं?',
    a: 'हां, बन जाती है. इसके लिए कोई app नहीं चाहिए, फोन का Chrome ही काफी है। एक ही शर्त है: आधार से आपका mobile number जुड़ा हो, वरना OTP कहां आएगा। बाकी बस अपने राज्य की Farmer Registry खोलिए और Create New User Account से शुरू कीजिए। हां, एक काम पहले कर लें — खसरा नंबर और बैंक passbook सामने रख लें। फिर दस मिनट में निपट जाएगा; बीच में कागज ढूंढने उठे तो portal का session टूटने का डर रहता है।',
  },
  {
    q: 'AgriStack ID, Farmer ID, किसान आईडी, FR ID. क्या ये सब अलग-अलग चीजें हैं?',
    a: 'नहीं, चारों एक ही चीज के नाम हैं। कोई AgriStack ID कहता है, कोई किसान पहचान पत्र, और कुछ portal पर short में FR ID (Farmer Registry ID) लिखा मिलता है। घबराइए मत. आपको एक ही आईडी बनवानी है, और वह हर जगह चलेगी। अलग-अलग नाम सुनकर दोबारा apply मत कर दीजिएगा।',
  },
  {
    q: 'AgriStack ID कैसे बनाएं. क्या उसका तरीका अलग है?',
    a: 'नहीं. AgriStack ID बनाने का तरीका वही है जो इस guide में ऊपर लिखा है, क्योंकि Farmer ID बनती ही AgriStack की Farmer Registry से है। अपने राज्य का Farmer Registry portal खोलिए, आधार + OTP से account बनाइए, जमीन और बैंक की details भरिए, approve होते ही आपकी AgriStack Farmer ID तैयार।',
  },
  {
    q: 'AgriStack और AgriSnet. क्या दोनों एक ही चीज हैं?',
    a: 'नहीं, दोनों अलग हैं और यहीं बहुत लोग भटक जाते हैं। AgriStack केंद्र सरकार का Digital Agriculture Mission है. हर राज्य की Farmer Registry इसी के तहत बनती है और Farmer ID वहीं से निकलती है। AgriSnet कुछ राज्यों का पुराना कृषि portal है, जहां योजनाओं की जानकारी और दूसरी सेवाएं मिलती हैं। AgriSnet पर घंटों ढूंढने के बाद आईडी न मिले तो अपने आप को कोसने की जरूरत नहीं वह उसका काम ही नहीं है। सीधे AgriStack वाली Farmer Registry पर जाइए।',
  },
  {
    q: 'Form में DVC name क्या भरना है?',
    a: 'यह खाना बस इतना पूछता है कि आपके कागज की जांच कौन करेगा. पटवारी/लेखपाल, कृषि सहायक, या ग्राम पंचायत। Drop-down में से चुनना होता है और राज्य के हिसाब से नाम बदलते रहते हैं। यहां अंदाजा लगाना भारी पड़ता है: गलत चुन दिया तो आपकी file गलत मेज पर चली जाती है और महीनों वहीं पड़ी रहती है, आपको पता भी नहीं चलेगा। दो मिनट लगाकर पटवारी या CSC वाले से पूछ लीजिए, फिर भरिए।',
  },
  {
    q: 'Farmer ID खो गई या number भूल गए तो?',
    a: 'इसमें घबराने जैसा कुछ नहीं, और दोबारा बनवाने की तो बात ही नहीं. ID एक बार बन गई तो registry में दर्ज रहती है। अपने राज्य की Farmer Registry पर आधार वाले mobile से login कीजिए, profile में आपकी Farmer ID जैसी थी वैसी मिलेगी और card फिर से download हो जाएगा। Password भूल गए हैं तो Forgot Password पर OTP से reset कर लें। और किसी बिचौलिये को इस काम के पैसे मत दीजिए. यह आप खुद पांच मिनट में कर लेंगे।',
  },
  {
    q: 'Registration reject हो गई. दोबारा कब apply कर सकता हूं?',
    a: 'Reject होने पर कारण status में दिखता है. ज्यादातर मामलों में नाम-मिलान या land record का फर्क। पहले वह गड़बड़ी ठीक कराएं (आधार update या तहसील से record सुधार), फिर दोबारा apply करें. कोई सीमा नहीं है। बिना कारण सुधारे बार-बार apply करने पर reject दोहराता रहेगा।',
  },
];

const FAQ_SCHEMA = buildFaqSchema(FAQS);

function Figure({ src, alt, caption, priority = false }: { src: string; alt: string; caption: string; priority?: boolean }) {
  return (
    <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        className="w-full object-cover"
        sizes="(max-width: 768px) 100vw, 768px"
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
      <figcaption className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
        {caption}
      </figcaption>
    </figure>
  );
}

function Sec({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-black text-[var(--color-text)] mt-9 mb-3">{children}</h2>;
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="border border-[var(--color-border)] px-3 py-2 text-left bg-[var(--color-bg-alt)]">
      {children}
    </th>
  );
}

function Td({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <td className={`border border-[var(--color-border)] px-3 py-2 ${strong ? 'font-medium' : ''}`}>
      {children}
    </td>
  );
}

function Tbl({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 overflow-x-auto">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  );
}

function Note({ tone, children }: { tone: 'ok' | 'warn'; children: React.ReactNode }) {
  const cls =
    tone === 'ok'
      ? 'bg-green-50 dark:bg-green-900/20 border-green-600 dark:border-green-500'
      : 'bg-amber-50 dark:bg-amber-900/20 border-amber-500';
  return (
    <div className={`my-4 p-4 border-l-4 rounded-r-xl text-sm text-[var(--color-text)] leading-relaxed ${cls}`}>
      {children}
    </div>
  );
}

export default function FarmerIdCardKaiseBanaye2027({ article }: { article: HindiArticle }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <p>
        देश के करोड़ों किसानों का data अब एक digital registry में जुड़ रहा है. और उसकी चाबी है एक unique
        number, जिसे सरकार <strong>Farmer ID</strong> यानी <strong>किसान आईडी</strong> (किसान पहचान पत्र) कह रही है। आधार की तरह ही समझिए,
        बस खेती के लिए। जिस किसान की यह आईडी बन गई, उसका नाम, जमीन का record और बैंक — तीनों एक जगह verified
        हैं। और जिसकी नहीं बनी? आने वाले समय में scheme-दर-scheme दिक्कत बढ़ती जाएगी।
      </p>
      <p>
        यह guide उसी सवाल का जवाब है जो आजकल हर गांव में पूछा जा रहा है. <em>किसान आईडी कैसे बनाएं, कहां
        बनाएं, और क्या-क्या लगेगा?</em> बिना घुमाए, seedha process। दो बातें शुरू में ही साफ कर दें, क्योंकि
        गांव में इन्हीं दोनों पर सबसे ज्यादा भ्रम है. <strong>इसका एक पैसा नहीं लगता</strong>, और आधार से
        mobile जुड़ा हो तो <strong>मोबाइल से दस मिनट</strong> में आप खुद बना सकते हैं। किसी बिचौलिये की
        जरूरत नहीं।
      </p>

      <p className="text-xs text-[var(--color-text-muted)]">✓ तथ्य जांचे गए: 17/12/2026 · स्रोत: PIB backgrounder 5 दिसंबर 2026, agristack.gov.in, upfr.agristack.gov.in</p>

      <Figure
        priority
        src="/images/articles/hindi-yojna/farmer-id-card/id-card-sample.webp"
        alt="AgriStack के तहत बनने वाला Farmer ID card का नमूना"
        caption="Farmer ID. खेती की दुनिया का आधार, एक unique number में पहचान, जमीन और बैंक"
      />

      <Note tone="ok">
        <strong>दिसंबर 2026 का हाल:</strong> PIB के 5 दिसंबर 2026 backgrounder के मुताबिक 30 नवंबर 2026 तक
        देश में <strong>11.64 करोड़ Farmer ID</strong> बन चुकी थीं। उत्तर प्रदेश के किसान अपना registration
        राज्य के आधिकारिक portal <strong>upfr.agristack.gov.in</strong> (UP Farmer Registry) पर करते हैं —
        नीचे UP वालों के लिए अलग से रास्ता और एक जरूरी चेतावनी दी है, क्योंकि camp की तारीखों को लेकर
        बाजार में आधी-अधूरी खबरें घूम रही हैं।
      </Note>

      <Sec>किसान आईडी (Farmer ID) है क्या चीज?</Sec>
      <p>
        केंद्र सरकार के <strong>AgriStack</strong> (Digital Agriculture Mission) के तहत हर राज्य अपनी{' '}
        <strong>Farmer Registry</strong> बना रहा है। इसमें आपकी तीन चीजें आपस में जुड़ती हैं. आधार वाली
        पहचान, खसरा-खतौनी वाली जमीन, और DBT वाला बैंक खाता। तीनों का मिलान हुआ, तो एक unique{' '}
        <strong>Farmer ID</strong> निकल आती है। फायदा साफ है. बार-बार कागज जमा करने का झंझट खत्म।
        Subsidy, बीमा (PMFBY), KCC loan, PM Kisan. हर जगह यही एक आईडी काम करेगी। AgriStack आखिर है क्या बला. यह अलग से{' '}
        <Link href="/articles/AgriStackKyaHai2026">अलग लेख में विस्तार से पढ़ सकते हैं</Link>।
      </p>

      <Sec>किसान आईडी बनाने के लिए जरूरी Documents, क्या-क्या चाहिए</Sec>
      <p>List लंबी नहीं है, पर हर चीज का अपना काम है:</p>
      <Figure
        src="/images/articles/hindi-yojna/farmer-id-card/documents-ready.webp"
        alt="आधार कार्ड, बैंक पासबुक, खतौनी और mobile, registration के लिए तैयार documents"
        caption="Registration से पहले ये documents एक जगह रख लें. आधा काम यहीं हो गया"
      />
      <Tbl>
        <thead>
          <tr>
            <Th>document</Th>
            <Th>किस काम आता है</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td strong>आधार कार्ड</Td>
            <Td>पहचान verify करने के लिए; इसी से OTP आएगा</Td>
          </tr>
          <tr>
            <Td strong>आधार से linked mobile number</Td>
            <Td>OTP इसी पर आता है। Link नहीं है तो पहले वह काम कराएं</Td>
          </tr>
          <tr>
            <Td strong>जमीन के कागज (खसरा/खतौनी)</Td>
            <Td>land record मिलान के लिए, ताजा नकल हो तो और अच्छा</Td>
          </tr>
          <tr>
            <Td strong>बैंक पासबुक</Td>
            <Td>DBT payment के लिए account details</Td>
          </tr>
          <tr>
            <Td strong>Passport size photo</Td>
            <Td>हर जगह नहीं, पर कुछ राज्यों के portal पर मांगी जाती है</Td>
          </tr>
        </tbody>
      </Tbl>
      <p>
        जो अड़चन बाकी सब से ज्यादा बार आती है, वह पहले ही बता दें, <strong>land record में नाम की spelling
        आधार से अलग होना</strong>। &quot;राम कुमार&quot; आधार में और &quot;रामकुमार&quot; खतौनी में. बस, verification
        अटक गया। Registration से पहले दोनों record मिला लें; फर्क हो तो पहले तहसील से ठीक कराएं।
      </p>

      <Sec>मोबाइल से Online registration. घर बैठे, step-by-step</Sec>
      <p>
        हर राज्य का अपना portal है, लेकिन ढांचा एक, main portal{' '}
        <a href="https://agristack.gov.in" target="_blank" rel="noopener noreferrer">agristack.gov.in</a> से
        अपने राज्य की Farmer Registry चुनिए (UP के लिए upfr.agristack.gov.in, महाराष्ट्र के लिए
        mhfr.agristack.gov.in)। कुछ राज्यों में यही काम उनके पुराने कृषि portal से जुड़ा हुआ है. जैसे
        पूर्वोत्तर और कुछ दक्षिणी राज्यों में <strong>AgriSnet</strong> पर कृषि सेवाएं मिलती हैं, लेकिन
        Farmer ID का असली registration AgriStack की Farmer Registry पर ही होता है। आगे का process इस table में:
      </p>
      <Figure
        src="/images/articles/hindi-yojna/farmer-id-card/agristack-portal.webp"
        alt="AgriStack Farmer Registry portal का registration page"
        caption="Portal पर आधार नंबर और OTP से ही खाता बनता है — कोई शुल्क नहीं"
      />
      <Tbl>
        <thead>
          <tr>
            <Th>चरण</Th>
            <Th>क्या करना है</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td strong>1</Td>
            <Td>
              Portal खोलकर <strong>Farmer</strong> option चुनें, फिर <strong>Create New User Account</strong>{' '}
              पर जाएं।
            </Td>
          </tr>
          <tr>
            <Td strong>2</Td>
            <Td>
              12 अंकों का आधार नंबर डालें, consent box tick करें, submit करें। आधार-linked mobile पर OTP
              आएगा. उसे डालकर verify करें।
            </Td>
          </tr>
          <tr>
            <Td strong>3</Td>
            <Td>Username-password बनाएं (mobile number ही username रहता है ज्यादातर जगह)। फिर उसी से login करें।</Td>
          </tr>
          <tr>
            <Td strong>4</Td>
            <Td>
              Dashboard पर <strong>Register as Farmer</strong> दबाएं। आधार से आपकी basic details अपने आप भर
              जाएंगी, address, category जितनी बची जानकारी है, खुद भरें।
            </Td>
          </tr>
          <tr>
            <Td strong>5</Td>
            <Td>
              <strong>Land details</strong> डालें. जिला, तहसील, गांव, खसरा नंबर। Portal land record से मिलान
              करेगा। कुछ राज्यों के form में यहीं <strong>DVC name</strong> का खाना आता है. यह पूछता है
              कि आपके कागज की जांच कौन करेगा: पटवारी/लेखपाल, कृषि सहायक या ग्राम पंचायत। List में से अपने
              क्षेत्र वाला चुनिए। पता न हो तो अंदाजे से मत भरिए. पटवारी से पूछ लीजिए, वरना file गलत मेज
              पर चली जाएगी।
            </Td>
          </tr>
          <tr>
            <Td strong>6</Td>
            <Td>बैंक details भरें, account number, IFSC।</Td>
          </tr>
          <tr>
            <Td strong>7</Td>
            <Td>
              सब check करके <strong>Submit</strong>। बस। अब verification का इंतजार, approve होते ही Farmer
              ID generate हो जाएगी और card PDF में download कर पाएंगे।
            </Td>
          </tr>
        </tbody>
      </Tbl>

      <div className="my-5 border-2 border-[var(--color-border)] rounded-2xl overflow-hidden bg-[var(--color-card)] shadow-sm">
        <div className="bg-green-50 dark:bg-green-900/20 border-b border-[var(--color-border)] px-4 py-2.5">
          <span className="text-green-700 dark:text-green-300 text-xs font-bold">
             पहले guide पढ़ी? अब official site पर जाएं:
          </span>
        </div>
        <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
          <div>
            <p className="font-bold text-[var(--color-text)] text-sm">AgriStack. Farmer Registry Portal</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              Government of India, agristack.gov.in
            </p>
          </div>
          <a
            href="https://agristack.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg font-bold hover:bg-[var(--color-primary-dark)] transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            agristack.gov.in खोलें ↗
          </a>
        </div>
      </div>

      <Sec>Online नहीं हो पा रहा? CSC वाला रास्ता</Sec>
      <p>
        सच बताएं तो हर किसान के लिए online form भरना आसान नहीं. Network की दिक्कत, आधार में mobile link
        नहीं, या बस portal समझ नहीं आ रहा। कोई बात नहीं। नजदीकी <strong>CSC (जन सेवा केंद्र)</strong> पर
        जाइए, ऊपर वाले documents साथ ले जाइए। वहां biometric से आधार verification हो जाता है, mobile-link की
        जरूरत भी नहीं पड़ती। कई राज्यों में गांव-गांव <strong>camp</strong> भी लग रहे हैं जहां पटवारी/कृषि
        विभाग की team मौके पर ही registration करती है. अपने ग्राम पंचायत से पूछते रहिए।
      </p>
      <Figure
        src="/images/articles/hindi-yojna/farmer-id-card/csc-registration.webp"
        alt="CSC केंद्र पर biometric से Farmer ID registration कराता किसान"
        caption="CSC पर biometric verification से काम हो जाता है. आधार में mobile link न हो तब भी"
      />
      <p>
        एक अनुभव field से. MP के एक गांव में camp लगा तो जिन किसानों के land record पहले से साफ-सुथरे थे,
        उनकी आईडी उसी हफ्ते बन गई। जिनके record में वरासत दर्ज नहीं थी (जमीन अब भी दादा के नाम), वो महीनों
        अटके रहे। सीख: <strong>record पहले सुधारो, registration बाद में</strong>. उल्टा करोगे तो इंतजार ही
        मिलेगा।
      </p>

      <Sec>खसरा, खतौनी, registry. तीनों का फर्क दो मिनट में</Sec>
      <p>
        Registration में जमीन के कागज मांगे जाते हैं तो बहुत किसान उलझ जाते हैं कि कौन सा लेकर जाएं।
        सीधी भाषा में, <strong>खसरा नंबर</strong> आपके खेत के टुकड़े का पता है. घर के plot नंबर की तरह;
        form के Land details वाले खाने में यही भरना होता है।
        <strong> खतौनी</strong> वह रजिस्टर है जिसमें लिखा है कि किस खसरे पर किस-किसका नाम और कितना
        हिस्सा दर्ज है. असली काम की चीज यही है, verification इसी से मिलता है। और <strong>registry (बैनामा)</strong>
        खरीद-बिक्री का दस्तावेज है. यह अकेला काफी नहीं, क्योंकि जब तक बैनामे के बाद नामांतरण
        कराकर खतौनी में नाम नहीं चढ़ा, सरकारी record की नजर में जमीन पुराने मालिक की है।
      </p>
      <p>
        ताजा खतौनी निकालने के लिए अब तहसील जाना जरूरी नहीं. ज्यादातर राज्यों के bhulekh portal
        (UP का upbhulekh.gov.in, MP का mpbhulekh.gov.in वगैरह) पर खसरा नंबर या नाम से online नकल
        निकल जाती है। Registration से पहले यही नकल निकालकर आधार से नाम मिला लेना बेहद सस्ता
        बीमा है. पांच मिनट का काम, और हफ्तों का अटकाव बच जाता है।
      </p>

      <Sec>किसान आईडी कैसी दिखती है, डाउनलोड कहां से होगी?</Sec>
      <p>
        गांव में सबसे ज्यादा यही गलतफहमी है. लोग महीनों डाकिये का रास्ता देखते रहते हैं कि आधार जैसा कोई
        card घर आएगा। नहीं आएगा। Farmer ID दरअसल एक <strong>unique number</strong> है जो आपके नाम, जमीन और
        बैंक से बंधा हुआ है। कागज वाला card उसकी बस एक copy है. असली चीज वह number है और portal पर दर्ज
        आपकी profile।
      </p>
      <p>
        Card देखने में साधारण है। ऊपर राज्य और Farmer Registry का नाम, नीचे आपका नाम, पिता या पति का नाम,
        गांव-तहसील-जिला, आपकी Farmer ID और एक QR code। वही QR काम की चीज है; scheme के counter पर बाबू
        उसे scan करता है और आपकी details screen पर आ जाती हैं।
      </p>
      <p>
        <strong>निकालने का तरीका सीधा है</strong>. अपने राज्य की Farmer Registry पर वही mobile या
        username डालकर login करें जिससे registration किया था। Profile या Dashboard में आपकी Farmer ID
        दिख जाएगी, और वहीं <strong>Download</strong> या <strong>Print Farmer Card</strong> का option
        मिलेगा. PDF आ जाएगी। एक सलाह. PDF निकालकर उसी वक्त अपने ही WhatsApp पर भेज दें। बाद में camp
        हो या बैंक, फोन में तुरंत मिल जाएगी और हर बार login करने का झंझट नहीं रहेगा।
      </p>
      <p>
        Registration approve होने से पहले download का option नहीं आता, status pending है तो card भी नहीं
        बनेगा, इंतजार के अलावा चारा नहीं। और सुनिए. कोई app या website पैसे लेकर &ldquo;Farmer ID card
        download&rdquo; कराने की बात करे तो वहीं रुक जाइए। यह सरकारी portal से खुद निकलती है, मुफ्त।
      </p>

      <Sec>Status कैसे check करें?</Sec>
      <p>
        अपने राज्य के portal पर <strong>Check Enrollment Status</strong> का option होता है. आधार नंबर या
        registered mobile डालिए, OTP verify कीजिए, स्थिति सामने। Status अगर लंबे समय तक pending दिखे तो
        अपने क्षेत्र के कृषि अधिकारी या पटवारी से मिलिए. अटकने की वजह लगभग हमेशा land record का मिलान होती
        है।
      </p>
      <p>
        <strong>और वह सवाल जो हर कोई पूछता है। कितने दिन लगेंगे?</strong> आधार का OTP तो हाथ के हाथ हो
        जाता है, अटकाव उसके बाद शुरू होता है। जिनकी खतौनी में नाम आधार से हूबहू मिल जाता है, उनकी ID
        हफ्ते भर के अंदर approve हो जाती है। लेकिन नाम में जरा भी फर्क हो, विरासत के बाद नामांतरण अटका
        पड़ा हो, या जमीन joint खाते की हो. तो मामला हफ्तों खिंच सकता है, क्योंकि तब file पटवारी की मेज
        पर जाकर बैठ जाती है। समझने वाली बात यही है: देर portal नहीं कराता, कागज का मिलान कराता है।
        इसीलिए apply करने से पहले खतौनी निकालकर नाम मिला लेना सबसे सस्ता बीमा है।
      </p>

      <Sec>Registration अटकने की 4 आम वजहें. और हर एक का इलाज</Sec>
      <p>
        Portal पर form जमा होना आधी कहानी है; असली परीक्षा verification में होती है। जो मामले अटकते
        हैं, लगभग सब इन चार खानों में गिरते हैं:
      </p>
      <Tbl>
        <thead>
          <tr>
            <Th>अड़चन</Th>
            <Th>इलाज</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td strong>नाम का मिलान fail. आधार और खतौनी में spelling अलग</Td>
            <Td>
              दोनों में से जो गलत है उसे सुधारें. आधार केंद्र से आधार, तहसील से खतौनी। सुधार के बाद ही
              apply करें।
            </Td>
          </tr>
          <tr>
            <Td strong>जमीन अब भी पुरखों के नाम. विरासत के बाद नामांतरण (mutation) नहीं हुआ</Td>
            <Td>
              पटवारी/तहसील में वारिसों के नाम दर्ज कराएं. यह काम समय लेता है, इसे टालें नहीं, इसी से
              शुरुआत करें।
            </Td>
          </tr>
          <tr>
            <Td strong>आधार में mobile link नहीं. OTP आता ही नहीं</Td>
            <Td>आधार केंद्र पर number update कराएं, या CSC पर biometric रास्ता पकड़ें।</Td>
          </tr>
          <tr>
            <Td strong>खसरा नंबर मेल नहीं खाता। पुराना नंबर भर दिया या चकबंदी के बाद नंबर बदल गया</Td>
            <Td>ताजा खतौनी निकलवाकर उसी में लिखा नंबर भरें. याद्दाश्त से नहीं।</Td>
          </tr>
        </tbody>
      </Tbl>

      <Sec>ID बन जाने के बाद क्या बदलेगा. आपके काम की बात</Sec>
      <p>
        Farmer ID कोई दीवार पर टांगने वाला certificate नहीं है. यह काम आने वाली चाबी है। जहां-जहां
        यह काम आएगी: PM Kisan की नई registration और record-सुधार, फसल बीमा (PMFBY) का claim —
        जहां जमीन और बुवाई का verified record सीधा काम आता है, KCC loan. बैंक को जमीन का प्रमाण
        अलग से जमा करने का झंझट घटता है, और खाद-बीज subsidy तथा मंडी में सरकारी खरीद का
        registration। सब जगह एक ही verified पहचान. यही इसका असली फायदा है।
      </p>
      <p>
        एक चेतावनी भी. ID बनने के बाद आपका data registry में है; अब जमीन बेचने-खरीदने या विरासत
        के बाद record का update कराना न भूलें। Registry में पुरानी जानकारी पड़ी रही तो आगे उसी से जुड़ी
        योजनाएं अटकेंगी। और अपनी Farmer ID किसी अनजान आदमी को न दें. OTP की तरह यह भी आपकी
        पहचान है; गलत हाथों में जाकर फर्जी claim का जरिया बन सकती है।
      </p>

      <Sec>आंकड़े झूठ नहीं बोलते। कितने किसानों की ID बन चुकी है</Sec>
      <p>
        यह कोई कागजों में अटकी योजना नहीं है। March 2026 में संसद में सरकार ने बताया कि 19 राज्यों में
        <strong> 9.20 करोड़ से ज्यादा Farmer ID</strong> generate हो चुकी हैं। गिनती में आगे UP, 1.99 करोड़;
        फिर महाराष्ट्र 1.31 करोड़, MP 1.04 करोड़ और राजस्थान करीब 83 लाख (
        <a href="https://www.devdiscourse.com/article/headlines/3848990-agristack-revolution-920-crore-farmer-ids-rolled-out" target="_blank" rel="noopener noreferrer">
          source: संसद में दिया गया आंकड़ा, March 2026
        </a>
        )। सीधे शब्दों में, आपके गांव के आधे से ज्यादा किसानों की ID शायद बन भी चुकी है. और जो बचे हैं, उन्हीं
        तक पहुंचने के लिए camps और CSC का जोर है।
      </p>
      <p>
        और गिनती यहीं नहीं रुकी। 23 अक्टूबर 2026 की रात तक देश भर में <strong>11 करोड़ Farmer ID</strong>{' '}
        बन चुकी थीं — 31 मार्च 2027 की तय तारीख से पूरे पांच महीने पहले। कृषि मंत्री शिवराज सिंह चौहान
        ने 24 अक्टूबर को इसका ऐलान किया (
        <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2327905" target="_blank" rel="noopener noreferrer">
          PIB release, 24 अक्टूबर 2026
        </a>
        )। इसी registry के जरिए अब तक <strong>6 करोड़ से ज्यादा किसानों</strong> को अलग-अलग योजनाओं का
        सीधा फायदा मिल चुका है। गिनती आगे भी बढ़ी — PIB backgrounder (5 दिसंबर 2026) के मुताबिक
        30 नवंबर 2026 तक <strong>11.64 करोड़ Farmer ID</strong> बन चुकी थीं। यानी ID बनवाना अब किसी
        आने वाले नियम की तैयारी नहीं, चल रही व्यवस्था का हिस्सा है।
      </p>
      <p>
        इस registry का फायदा कागज पर नहीं, जमीन पर भी दिख चुका है। महाराष्ट्र ने Kharif 2025 के
        फसल नुकसान का मुआवजा, <strong>₹14,000 करोड़ से ज्यादा</strong>. इसी registry के verified data
        के सहारे पांच दिन के भीतर किसानों तक पहुंचाया। पहले ऐसे मुआवजे में सर्वे, सत्यापन और लिस्टों
        में महीने लगते थे। जिस किसान की ID बनी थी, पैसा सीधा आया; जिसकी नहीं, वह लाइन में लगा।
        यही फर्क आगे हर योजना में दिखेगा।
      </p>

      <Sec>Haryana का तरीका. एक सच्चा उदाहरण कि राज्य इसे कैसे चला रहे हैं</Sec>
      <p>
        December 2025 में Haryana सरकार ने ऐलान किया कि राज्य के <strong>1.38 करोड़ Farm ID</strong>
        Aadhaar-OTP से बनाए जाएंगे, और इसके लिए गांव-स्तर पर राजस्व और कृषि विभाग मिलकर camp
        लगाएंगे. शुरुआत अम्बाला, पंचकूला और फरीदाबाद से हुई (
        <a href="https://www.thehindubusinessline.com/news/national/haryana-launches-drive-to-create-138-crore-farm-ids-by-february-2026/article70405804.ece" target="_blank" rel="noopener noreferrer">
          The Hindu BusinessLine, PTI report
        </a>
        )। लक्ष्य था February 2026 तक registry और Digital Crop Survey दोनों पूरे करना।
      </p>
      <p>
        आपके काम की बात इसमें यह है. जब राज्य इस तरह की deadline लेकर चलते हैं, तो आखिरी हफ्तों
        में camp की लाइनें लंबी और website धीमी पड़ जाती है। जिन किसानों ने पहले हफ्तों में
        कागज तैयार रखकर निपटा लिया, उनका काम मिनटों में हुआ; जो आखिरी दिन पहुंचे, वे घंटों लाइन में
        खड़े रहे। आपके राज्य में भी ऐसी drive आए तो पहले हफ्ते वाले बनिए, आखिरी दिन वाले नहीं।
      </p>
      <p>
        दूसरी बात, registry में सिर्फ जमीन वाले पुरुष किसान नहीं आते। सरकारी ऐलान में साफ कहा गया
        है कि महिला किसान, और जिन राज्यों में नियम इजाजत देते हैं वहां tenant/बटाईदार भी इसमें
        शामिल होंगे। जिन किसानों के पास mobile नहीं है, उनके लिए FPO, कृषि सखी और CSC को जिम्मा
        दिया गया है. अर्थात् &quot;मेरे पास smartphone नहीं&quot; अब बहाना नहीं रहा, रास्ता हर किसी के
        लिए खुला है।
      </p>

      <Sec>PM Kisan से इसका क्या रिश्ता है?</Sec>
      <p>
        सीधा रिश्ता। PM Kisan की नई registration में कई राज्यों में अब Farmer ID मांगी जाने लगी है, और
        आगे यह पूरे DBT system की रीढ़ बनने वाली है। तात्पर्य. जो किसान PM Kisan की{' '}
        <Link href="/articles/PmKisanMasterGuide2026">किस्त लेते हैं</Link> या{' '}
        <Link href="/articles/KisanCreditCardOnlineApply2026">KCC</Link> बनवाना चाहते हैं, उनके लिए यह आईडी
        काम आएगी। एक बात फिर साफ कर दें — Farmer ID न होने पर अगली किस्त रोकने की कोई official
        घोषणा December 2026 तक नहीं मिली है, ऐसी खबरों पर घबराकर पैसे न दें। फिर भी जितनी जल्दी बनवा
        लें, उतना आराम; आखिरी वक्त पर सबको एक साथ याद आती है और काम हफ्तों खिंचता है।
      </p>

      <Sec>उत्तर प्रदेश वालों के लिए: UP Farmer Registry (UPFR) का रास्ता</Sec>
      <p>
        UP में यही काम <strong>UP Farmer Registry</strong> कहलाता है और इसका आधिकारिक portal है{' '}
        <a href="https://upfr.agristack.gov.in" target="_blank" rel="noopener noreferrer">
          upfr.agristack.gov.in
        </a>
        । तरीका वही है जो ऊपर लिखा है, बस जमीन वाला हिस्सा UP की खतौनी से मिलता है — जिला, तहसील,
        गांव चुनकर खाता/गाटा नंबर डालिए, portal आपके नाम और हिस्से (अंश) को record से मिलाएगा।
        यहीं सबसे ज्यादा अटकाव होता है: खतौनी में नाम की spelling आधार से अलग, या विरासत के बाद
        नामांतरण अधूरा। ऐसा हो तो पहले लेखपाल/तहसील से record ठीक कराइए, portal पर बार-बार
        apply करने से कुछ नहीं होगा।
      </p>
      <p>
        December में गांव-गांव registration camp की खबरें खूब चली हैं, कुछ खबरों में 31 दिसंबर 2026
        तक camp चलने की बात है। सच यह है कि हमें इस तारीख का कोई official UP सरकारी notification
        नहीं मिला, इसलिए इसे पक्की आखिरी तारीख मानकर भाग-दौड़ मत कीजिए। अपने ग्राम सचिवालय या
        लेखपाल से पूछ लीजिए कि आपके गांव में camp कब है — और camp न भी लगे तो portal और जन सेवा
        केंद्र (CSC) का रास्ता खुला रहता है। एक नियम हर जगह लागू है: आधार नंबर और OTP सिर्फ
        आधिकारिक portal पर या CSC पर सामने बैठकर डालें, किसी website या फोन करने वाले को कभी नहीं।
      </p>
      <div className="my-5 flex flex-col sm:flex-row gap-3">
        <a
          href="https://upfr.agristack.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm px-4 py-2.5 bg-[var(--color-primary)] text-white rounded-lg font-bold hover:bg-[var(--color-primary-dark)] transition-colors"
        >
          UP Farmer Registry खोलें ↗
        </a>
        <a
          href="https://pmkisan.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm px-4 py-2.5 border border-[var(--color-border)] rounded-lg font-bold text-[var(--color-text)]"
        >
          PM Kisan status — pmkisan.gov.in ↗
        </a>
      </div>

      <Sec>राज्य-दर-राज्य हाल. कहां क्या चल रहा है</Sec>
      <p>
        Registry सब जगह एक रफ्तार से नहीं चल रही। UP, MP, महाराष्ट्र और गुजरात में काम
        आगे है. वहां camp भी ज्यादा लगे हैं और portal भी ज्यादा चले हुए हैं। कुछ राज्य अभी registry
        खड़ी करने की प्रक्रिया में हैं. वहां के किसान को portal पर अपना राज्य न दिखे तो घबराने की जरूरत
        नहीं; कृषि विभाग से पूछते रहिए कि आपके यहां enrollment कब खुल रहा है।
      </p>
      <p>
        दूसरा फर्क. कहीं यह काम पटवारी के हाथ में है, कहीं कृषि सहायक के, और कहीं CSC को आगे किया
        गया है। लिहाजा पड़ोस के जिले का तरीका आपके यहां हूबहू लागू हो, यह जरूरी नहीं। अपने यहां की
        व्यवस्था ग्राम पंचायत या कृषि कार्यालय से ही confirm करें। एक चीज जरूर हर जगह एक-सी है —
        आधार + जमीन + बैंक का मिलान, और मिलान में गड़बड़ी हो तो अटकाव।
      </p>

      <Sec>Camp में जाने से पहले, 5 मिनट की तैयारी</Sec>
      <p>
        गांव में camp लगे तो भीड़ में खाली हाथ मत पहुंचिए. आधे लोग उसी जगह से लौटाए जाते हैं क्योंकि
        कोई कागज घर छूट गया। जाने से पहले तीन चीजें थैले में डाल लें. आधार card (original), ताजा
        खतौनी की नकल, बैंक passbook. और वह mobile साथ रखें जिसका नंबर आधार से जुड़ा है। घर के
        जिन बड़े-बूढ़ों के नाम जमीन है, उन्हें भी साथ ले जाएं, biometric उन्हीं का लगेगा, आपका नहीं।
      </p>

      <Sec>दो किसान, दो timeline. फर्क कहां पड़ा</Sec>
      <p>
        एक ही गांव के दो किसानों का रास्ता सोचिए। पहले के पास आधार में चालू mobile जुड़ा था, खतौनी
        उसी के नाम, spelling दोनों जगह एक. घर बैठे portal पर 20 मिनट में form जमा, कुछ दिन में
        approval, ID download। दूसरे की जमीन अभी तक स्वर्गवासी पिता के नाम थी। पहले तहसील में
        नामांतरण की अर्जी, फिर वारिसों की सहमति के कागज, फिर नई खतौनी। तब जाकर registration।
        कुल समय: कई महीने। फर्क किस्मत का नहीं था. तैयारी का था।
      </p>
      <p>
        इसी वजह से यह guide बार-बार एक ही बात पर लौटती है. <strong>असली काम portal से पहले का है</strong>।
        Portal तो सिर्फ आईना है जो आपके record की सच्चाई दिखाता है। Record साफ है तो आईना भी साफ;
        record में गांठ है तो यही गांठ screen पर दिखेगी।
      </p>

      <Note tone="warn">
        एक ठगी जो इस registration के नाम पर चल निकली है. फोन आता है कि &quot;आपकी Farmer ID बननी
        है, आधार नंबर और अभी आया OTP बता दीजिए&quot;। समझ लीजिए. सरकारी व्यवस्था में कोई आपको phone
        करके OTP नहीं मांगता; OTP आप खुद portal पर या CSC operator के सामने बैठकर डालते हैं। फोन
        पर OTP बताया तो सामने वाला आपके आधार से कुछ भी कर सकता है। ऐसा call आए तो काट दें और
        1930 पर शिकायत करें।
      </Note>

      <Sec>आपके सवाल, सीधे जवाब</Sec>
      <ol className="my-4 space-y-4 list-none pl-0">
        {FAQS.map(({ q, a }, i) => (
          <li key={q} className="border-b border-[var(--color-border)] pb-4">
            <p className="font-semibold text-[var(--color-text)] text-sm mb-1">
              {i + 1}. {q}
            </p>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{a}</p>
          </li>
        ))}
      </ol>

      <Sec>आगे का रास्ता. तीन काम, इसी हफ्ते</Sec>
      <p>
        सबसे पहले आज शाम आधार और खतौनी निकालकर नाम की spelling मिला लीजिए. फर्क निकले तो पहले
        वही सुधार शुरू करें, बाकी सब बाद में। नाम मिल गया? तो अपने राज्य के portal पर account बनाकर form
        जमा कर दीजिए. या अगले camp/CSC का दिन पता कर लीजिए। उसके बाद बस status पर नजर, approve होते
        ही card download करके print और mobile दोनों में संभाल लें।
      </p>

      <p className="text-xs text-[var(--color-text-muted)] italic">
        जानकारी का स्रोत: पूरी प्रक्रिया{' '}
        <a href="https://agristack.gov.in" target="_blank" rel="noopener noreferrer">agristack.gov.in</a>{' '}
        (Ministry of Agriculture &amp; Farmers Welfare) और राज्य Farmer Registry portals (upfr.agristack.gov.in
        वगैरह) के registration flow से मिलाकर लिखी गई है। राज्य-विशेष rules बदलते रहते हैं,
        इस वजह से अपने राज्य के portal पर एक बार जरूर मिला लें (आखिरी जांच:{' '}
        {new Date(article.modifiedTime).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })})।
      </p>

      <div className="mt-10">
        <h3 className="font-black text-[var(--color-text)] mb-3 text-base">इस विषय से जुड़े बाकी page</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm">
          <li>
            <Link href="/articles/AgriStackKyaHai2026">AgriStack Kya Hai?</Link>
          </li>
          <li>
            <Link href="/articles/PmKisanMasterGuide2026">PM Kisan की A-to-Z पूरी guide</Link>
          </li>
          <li>
            <Link href="/articles/PmKisanEkycOnline2026">eKYC पूरा करने का तरीका</Link>
          </li>
          <li>
            <Link href="/articles/KisanCreditCardOnlineApply2026">KCC के लिए online आवेदन</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
