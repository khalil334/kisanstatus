import Link from 'next/link';
import Image from 'next/image';
import HindiRelatedFooter from '@/components/HindiRelatedFooter';
import type { HindiArticle } from '@/lib/hindi-articles-data';
import { buildFaqSchema } from '@/lib/faq-schema';

const FAQS = [
  {
    q: 'मैं बटाई पर खेती करता हूं, जमीन मेरे नाम नहीं है. मुझे पैसा मिलेगा?',
    a: 'मिल सकता है, पर एक शर्त पर. आपके पास वैध CCRC (Crop Cultivator Rights Card) होना चाहिए। यही कार्ड सरकार के कागज में यह दर्ज करता है कि इस मौसम में जमीन जोतने वाला आप हैं। कार्ड नहीं है तो नाम सूची में आने का कोई रास्ता नहीं; कार्ड है तो जमीन के मालिक न होने से हक पर फर्क नहीं पड़ता।',
  },
  {
    q: 'CCRC कहां बनता है और कितने दिन चलता है?',
    a: 'गांव के रायथु सेवा केंद्र (RSK) से। जरूरी बात: कार्ड एक फसल मौसम का होता है. हर सीजन नया कराइए। यहीं किसान चूकते हैं।',
  },
  {
    q: 'जमीन का मालिक भी ले रहा है और मैं बटाईदार भी. दोनों को मिलेगा?',
    a: 'यह उलझन का असली मुद्दा है। पीएम किसान वाला ₹6,000 का हिस्सा जमीन के रिकॉर्ड पर चलता है, इसलिए वह मालिक के खाते में जाता है। राज्य की योजना में CCRC वाले जोतने वाले को शामिल किया गया है। इसका मतलब दोनों का दर्जा एक जैसा नहीं होता. अपने मामले में क्या बनता है, यह RSK में अपना CCRC और सर्वे नंबर दिखाकर लिखित में पूछ लेना सबसे सुरक्षित तरीका है।',
  },
  {
    q: 'पोर्टल पर नाम है, फिर भी खाते में पैसा नहीं आया. कहां शिकायत करें?',
    a: 'पहले बैंक स्टेटमेंट देखें, फिर शाखा में एनपीसीआई मैपिंग जांच कराएं. निष्क्रिय या बंद खाते में गया पैसा लौट जाता है। इसके बाद अपने RSK में मामला दर्ज कराएं और पावती लें। भुगतान तथा लाभार्थी सूची से जुड़ी शिकायत के लिए 155251 और आंध्र प्रदेश के आम किसान हेल्पलाइन 1902 पर भी बात हो सकती है।',
  },
  {
    q: 'एक साल में कुल कितनी बार पैसा आता है?',
    a: 'तीन बार। सालाना ₹20,000 तीन किस्तों में बंटता है और हर किस्त में राज्य तथा केंद्र दोनों का हिस्सा साथ जुड़कर आता है। तारीखें राज्य सरकार तय करती है, इसलिए किसी निजी वेबसाइट की बताई तारीख पर भरोसा न करें।',
  },
];

const FAQ_SCHEMA = buildFaqSchema(FAQS);

function Hd({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-black text-[var(--color-text)] mt-8 mb-3 pb-2 border-b-2 border-green-200 dark:border-green-900">
      {children}
    </h2>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return <h3 className="text-base font-bold text-[var(--color-text)] mt-6 mb-2">{children}</h3>;
}

function Note({ tone, children }: { tone: 'green' | 'amber' | 'red'; children: React.ReactNode }) {
  const cls =
    tone === 'green'
      ? 'bg-green-50 dark:bg-green-900/20 border-green-600'
      : tone === 'red'
        ? 'bg-red-50 dark:bg-red-900/20 border-red-600'
        : 'bg-amber-50 dark:bg-amber-900/20 border-amber-500';
  return (
    <div className={`my-4 p-4 border-l-4 rounded-r-xl text-sm leading-relaxed text-[var(--color-text)] ${cls}`}>
      {children}
    </div>
  );
}

export default function AnnadataSukhibhavaStatusHindi({ article }: { article: HindiArticle }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
        <Image
          src="/images/articles/rajya-yojna/annadata-sukhibhava-status-check-2026/hero.webp"
          alt="आंध्र प्रदेश का किसान खेत में अन्नदाता सुखीभव योजना"
          width={1200}
          height={675}
          className="w-full object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
        <figcaption className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
          रायथु भरोसा से अन्नदाता सुखीभव. नाम बदला, रकम बढ़ी
        </figcaption>
      </figure>

      <p>
        योजना का नाम बदला, तो सबसे पहला सवाल यही उठा. पुराना रिकॉर्ड चलेगा या नहीं? घबराहट
        वाजिब है। आंध्र प्रदेश में किसानों को मिलने वाली मदद का नाम बदला, रकम बदली, और कागज की शर्तें
        भी थोड़ी बदलीं। लेकिन एक बात साफ है: जो पुराने लाभार्थी थे, उनका रिकॉर्ड कहीं गायब नहीं हुआ।
      </p>
      <p>
        पहले इसका नाम था <strong>वाईएसआर रायथु भरोसा</strong>। सत्ता बदलने के बाद 2024 में इसकी जगह
        <strong> अन्नदाता सुखीभव</strong> ने ली, जो सत्तारूढ़ गठबंधन के &ldquo;सुपर सिक्स&rdquo; वादों में
        से एक है। नाम का अर्थ भी वही है जो योजना का मकसद. अन्न देने वाला सुखी रहे।
      </p>
      <p>
        आम किसान के लिए इस बदलाव का असली मतलब एक ही है: रकम बढ़ गई। पहले जहां केंद्र के ₹6,000 के साथ
        राज्य का अपना हिस्सा जुड़ता था, अब कुल आंकड़ा <strong>₹20,000 सालाना</strong> तक पहुंच गया है।
      </p>

      <Note tone="green">
        <strong>एक नजर में:</strong> अन्नदाता सुखीभव से पात्र किसान परिवार को साल में ₹20,000 मिलते हैं
       . ₹14,000 आंध्र प्रदेश सरकार का और ₹6,000 केंद्र की पीएम किसान का। पैसा तीन किस्तों में सीधे
        खाते में आता है। स्थिति देखने की जगह —{' '}
        <a href="https://annadathasukhibhava.ap.gov.in" target="_blank" rel="noopener noreferrer">
          annadathasukhibhava.ap.gov.in
        </a>{' '}
        पर आधार नंबर डालकर। बटाईदार किसान के लिए एक अलग कागज चाहिए, जिसका नाम है CCRC।
      </Note>

      <Hd>₹20,000 का हिसाब. दो सरकारें, एक खाता</Hd>
      <p>
        यह रकम एक जगह से नहीं आती। दो स्रोत हैं। पीएम किसान का केंद्रीय हिस्सा ₹6,000 सालाना है. वह
        देशभर में एक जैसा है। उसके ऊपर आंध्र प्रदेश सरकार अपनी तरफ से ₹14,000 और डालती है। कुल हुआ
        ₹20,000, और यही आंकड़ा हर सरकारी घोषणा में दोहराया जाता है।
      </p>
      <p>
        ध्यान देने वाली बात. किस्त में दोनों हिस्से साथ आते हैं। वित्तीय वर्ष 2026-27 की पहली किस्त का
        ढांचा देखिए: कुल <strong>₹7,000</strong>, जिसमें ₹5,000 राज्य का और ₹2,000 केंद्र का हिस्सा था।
        यानी किसान के खाते में एक ही किस्त में दोनों सरकारों का पैसा पहुंचता है।
      </p>

      <Sub>किस्तों का दर्ज हिसाब</Sub>
      <div className="my-4 overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--color-bg-alt)]">
              <th className="border border-[var(--color-border)] px-3 py-2 text-left">किस्त</th>
              <th className="border border-[var(--color-border)] px-3 py-2 text-left">कब जारी हुई</th>
              <th className="border border-[var(--color-border)] px-3 py-2 text-left">प्रति किसान राशि</th>
              <th className="border border-[var(--color-border)] px-3 py-2 text-left">कुल रकम / लाभार्थी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">पहली (2025-26)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">2 अगस्त 2025</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹7,000</td>
              <td className="border border-[var(--color-border)] px-3 py-2">राज्य ₹2,342.92 करोड़ + केंद्र ₹831.51 करोड़</td>
            </tr>
            <tr>
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">दूसरी (2025-26)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">नवंबर-दिसंबर 2025</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹7,000</td>
              <td className="border border-[var(--color-border)] px-3 py-2">लगभग ₹3,135 करोड़ / 46.85 लाख किसान</td>
            </tr>
            <tr>
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">तीसरी (2025-26)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">मार्च 2026 (उगादी के आसपास)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹6,000</td>
              <td className="border border-[var(--color-border)] px-3 py-2">तीनों किस्तों का जोड़ लगभग ₹8,985 करोड़</td>
            </tr>
            <tr className="bg-[var(--color-bg-alt)]">
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">पहली (2026-27)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">20 जून 2026</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹7,000 (₹5,000 + ₹2,000)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">करीब ₹3,125 करोड़ / 46.85 लाख परिवार</td>
            </tr>
            <tr>
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">दूसरी (2026-27)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">30 अक्टूबर 2026</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹7,000 (₹5,000 + ₹2,000)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹3,125.47 करोड़ / 46,85,838 परिवार</td>
            </tr>
            <tr>
              <td className="border border-[var(--color-border)] px-3 py-2 font-medium">तीसरी (2026-27)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">तारीख़ घोषित नहीं (दिसंबर 2026 तक)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">₹6,000 (₹4,000 + ₹2,000)</td>
              <td className="border border-[var(--color-border)] px-3 py-2">यही किस्त बाकी है</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        तालिका से दो बातें साफ निकलती हैं। पहली — ₹7,000 + ₹7,000 + ₹6,000 = ₹20,000; तीनों किस्तें
        बराबर नहीं होतीं। दूसरी. जारी होने की तारीखों का कोई तय कैलेंडर नहीं है। 20 जून 2026 वाली किस्त तो जानबूझकर राष्ट्रीय पीएम किसान उत्सव दिवस के दिन
        जारी की गई थी।
      </p>
      <Note tone="amber">
        <strong>दिसंबर 2026 की स्थिति:</strong> इस साल की दो किस्तें — 20 जून और 30 अक्टूबर — जा चुकी
        हैं, यानी ₹14,000 खाते में आ चुका होना चाहिए। बाकी है तीसरी किस्त ₹6,000, जिसकी तारीख़ राज्य
        सरकार ने अभी घोषित नहीं की; सोशल मीडिया पर घूमती कोई तय तारीख़ आधिकारिक नहीं है। दूसरी किस्त
        में करीब 17,828 खातों में पैसा तकनीकी वजहों (आधार-seeding न होना, बंद खाता) से अटका reported
        है — आपका पैसा न आया हो तो पहले बैंक में NPCI mapping और e-KYC जांचिए, फिर RSK जाइए। राज्य और
        केंद्र का हिस्सा कभी-कभी अलग-अलग credit भी दिखता है, इसलिए statement में दोनों entry देखिए।
      </Note>
      <p>
        एक और आंकड़ा जो कम बताया जाता है: 20 जून 2026 की किस्त में शामिल 46,85,838 परिवारों में
        45,69,817 जमीन-मालिक किसान परिवार थे और 1,16,021 परिवार वन अधिकार (RoFR) पट्टे वाले। यानी वन भूमि
        पर मान्यता प्राप्त खेती करने वाले भी इस दायरे में आते हैं।
      </p>

      <figure className="my-5 rounded-2xl overflow-hidden border border-[var(--color-border)]">
        <Image
          src="/images/articles/rajya-yojna/annadata-sukhibhava-status-check-2026/tenant-farmer-ccrc.webp"
          alt="बटाईदार किसान CCRC कार्ड के साथ"
          width={1200}
          height={675}
          className="w-full object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          loading="lazy"
        />
        <figcaption className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
          जमीन अपने नाम नहीं? CCRC ही आपका रास्ता है
        </figcaption>
      </figure>

      <Hd>CCRC. इस योजना की सबसे उलझी हुई चीज</Hd>
      <p>
        अब उस हिस्से पर आते हैं जिसकी वजह से सबसे ज्यादा फोन आते हैं। अगर आप जमीन के मालिक हैं तो कहानी
        सीधी है. रिकॉर्ड आपके नाम है, पीएम किसान में नाम है, पैसा आ जाएगा। लेकिन आंध्र प्रदेश में
        लाखों किसान दूसरे की जमीन जोतते हैं। उनके लिए बनाया गया कागज है{' '}
        <strong>CCRC. Crop Cultivator Rights Card</strong>, यानी फसल जोतने वाले के अधिकार का कार्ड।
      </p>
      <p>
        इसे समझने का आसान तरीका यह है: जमीन का रिकॉर्ड बताता है कि जमीन किसकी है। CCRC बताता है कि इस
        मौसम में उस जमीन पर फसल कौन उगा रहा है। सरकारी मदद का दूसरा सिरा इसी कार्ड से जुड़ता है, क्योंकि
        बीज-खाद का खर्च जोतने वाला उठाता है, मालिक नहीं।
      </p>

      <Note tone="amber">
        <strong>सबसे जरूरी बात, जो अक्सर छूट जाती है:</strong> CCRC एक फसल मौसम के लिए बनता है। इसकी
        मियाद खत्म होते ही हक भी थम जाता है। हर सीजन नया कार्ड बनवाना पड़ता है. पिछले साल का कार्ड
        जेब में रखकर सूची में नाम की उम्मीद करना बेकार है।
      </Note>

      <Sub>कार्ड बनवाने का रास्ता</Sub>
      <ul className="my-4 space-y-2 list-disc pl-5 text-sm leading-relaxed">
        <li>
          गांव के <strong>रायथु सेवा केंद्र (RSK)</strong> में जाइए. यही आंध्र प्रदेश में किसान से जुड़े
          हर काम का पहला दरवाजा है।
        </li>
        <li>
          जमीन के मालिक और जोतने वाले, दोनों की सहमति वाली प्रक्रिया पूरी करनी होती है। ग्राम स्तर का
          कृषि सहायक और राजस्व कर्मचारी इसे दर्ज करते हैं।
        </li>
        <li>
          आधार, बैंक पासबुक और जिस जमीन पर खेती कर रहे हैं उसका सर्वे नंबर साथ रखिए। जोर देकर कार्ड की
          एक प्रति अपने पास रखिए. बाद में शिकायत के समय यही काम आती है।
        </li>
        <li>
          कार्ड बन जाने के बाद पोर्टल पर अपना नाम जांच लीजिए। कार्ड बनना और सूची में नाम आना, दो अलग
          चरण हैं।
        </li>
      </ul>
      <p>
        जमीन मालिक की सहमति वाला हिस्सा व्यवहार में सबसे कठिन होता है। कई मालिक डरते हैं कि कागज पर
        जोतने वाले का नाम आ जाने से जमीन पर दावा बन जाएगा ऐसा नहीं होता, यह कार्ड सिर्फ फसल मौसम के लिए
        खेती का हक दर्ज करता है, मालिकाना नहीं बदलता। यह बात मालिक को शांति से समझाने से काम बन जाता है।
      </p>

      <Hd>स्थिति कैसे देखें. कदम दर कदम</Hd>
      <p>
        इसमें दो मिनट लगते हैं। चाहिए सिर्फ आधार नंबर। न कोई शुल्क, न कोई दलाल. जो आदमी इस काम के
        पैसे मांगे, समझ लीजिए वह ठग है।
      </p>
      <ol className="my-4 space-y-2 pl-5 list-decimal text-sm leading-relaxed">
        <li>
          <a href="https://annadathasukhibhava.ap.gov.in" target="_blank" rel="noopener noreferrer">
            annadathasukhibhava.ap.gov.in
          </a>{' '}
          खोलिए। यही आधिकारिक पोर्टल है. मिलती-जुलती नाम वाली दूसरी वेबसाइटों से बचिए।
        </li>
        <li>
          मुखपृष्ठ पर स्थिति देखने वाला विकल्प चुनिए (पोर्टल पर यह <strong>Know Your Status</strong> /
          Check Status नाम से मिलता है)।
        </li>
        <li>अपना <strong>आधार नंबर</strong> भरिए और स्क्रीन पर दिख रहा कैप्चा कोड डालिए।</li>
        <li>
          Search दबाइए. आवेदन की स्थिति, सूची में नाम है या नहीं, और किस्त का भुगतान हुआ या नहीं, सब
          सामने आ जाएगा।
        </li>
        <li>
          लाभार्थी सूची गांव के हिसाब से भी देखी जा सकती है. पोर्टल पर <strong>Beneficiary List</strong>{' '}
          वाले विकल्प में जिला, मंडल और ग्राम पंचायत चुनकर पूरी सूची खुल जाती है। नाम खुद खोजना पड़ता है।
        </li>
        <li>जो स्क्रीन दिखे उसका स्क्रीनशॉट रख लीजिए। शिकायत के समय यही सबूत बनता है।</li>
      </ol>
      <p>
        केंद्र वाली किस्त का हिसाब इस पोर्टल पर पूरा नहीं मिलता। पीएम किसान की अलग स्थिति pmkisan.gov.in
        के Know Your Status से देखनी पड़ती है, और लाभार्थी सूची में नाम खोजने का तरीका{' '}
        <Link href="/articles/PmKisanBeneficiaryList2026">इस गाइड</Link> में क्रम से दिया है।
      </p>

      <Hd>पात्रता. कौन अंदर, कौन बाहर</Hd>
      <p>
        शर्तें ज्यादा नहीं हैं, पर हर एक पर पैसा टिका होता है।
      </p>
      <ul className="my-4 space-y-2 list-disc pl-5 text-sm leading-relaxed">
        <li>आंध्र प्रदेश का स्थायी निवासी हो।</li>
        <li>
          खेती की जमीन अपने नाम हो. या फिर वैध CCRC हो। वन अधिकार (RoFR) पट्टे वाले किसान भी शामिल
          किए गए हैं।
        </li>
        <li>
          पीएम किसान से जुड़ाव जरूरी है, क्योंकि ₹6,000 का हिस्सा वहीं से आता है। ई-केवाईसी अधूरी हो तो
          पूरी किस्त लटक सकती है।
        </li>
        <li>बैंक खाता आधार से जुड़ा और डीबीटी सक्षम हो, तथा खाता सक्रिय हो।</li>
        <li>
          बाहर रखे गए हैं — संस्थागत भूमि रखने वाले, सरकारी कर्मचारी, आयकर देने वाले, और पंजीकृत पेशेवर
          जैसे डॉक्टर, वकील, इंजीनियर।
        </li>
      </ul>
      <p>
        जमीन की सीमा को लेकर कई जगह पांच एकड़ तक की शर्त बताई जाती है। यह अंकड़ा निजी वेबसाइटों पर मिलता
        है, इसलिए अपनी जमीन इस सीमा के आसपास हो तो RSK में जाकर अपने मामले की पात्रता लिखित में पुछ लेना
        ही समझदारी है. अनुमान पर फसल का बजट नहीं बनाया जाता।
      </p>

      <Hd>पैसा नहीं आया तो क्या करें</Hd>
      <p>
        क्रम से चलिए, और हर कदम पर कागज रखिए। ज्यादातर मामले पहले दो कदमों में सुलझ जाते हैं।
      </p>
      <ul className="my-4 space-y-2 list-disc pl-5 text-sm leading-relaxed">
        <li>
          <strong>बैंक स्टेटमेंट देखिए।</strong> एसएमएस न आना आम बात है, पैसा आ चुका हो सकता है।
        </li>
        <li>
          <strong>पोर्टल पर स्थिति देखिए।</strong> नाम सूची में है और भुगतान लंबित दिखे तो मामला बैंक या
          सत्यापन का है, पात्रता का नहीं।
        </li>
        <li>
          <strong>एनपीसीआई मैपिंग जांच कराइए।</strong> डीबीटी की रकम हमेशा उसी खाते में उतरती है
          जिसकी आधार-सीडिंग सबसे ताजा है. फॉर्म में लिखा खाता मायने नहीं रखता। खाता बंद या निष्क्रिय
          निकला तो किश्त वापस चली जाती है और अगले चक्र में फिर भेजी जाती है।
        </li>
        <li>
          <strong>ई-केवाईसी पूरी कीजिए।</strong> यह RSK में बायोमेट्रिक से या पीएम किसान पोर्टल पर ओटीपी
          से होती है; दोनों तरीके <Link href="/articles/hi/ekyc-mobile-se">यहां</Link> समझाए हैं।
        </li>
        <li>
          <strong>शिकायत दर्ज कराइए।</strong> भुगतान और लाभार्थी सूची से जुड़ी शिकायत के लिए{' '}
          <strong>155251</strong>, और आंध्र प्रदेश के आम किसान हेल्पलाइन के लिए <strong>1902</strong>।
          शिकायत संख्या जरूर लिख लीजिए।
        </li>
      </ul>

      <Note tone="red">
        किसी भी स्थिति में स्थिति जांचने या ई-केवाईसी के नाम पर पैसा मांगने वाले पर भरोसा न करें। पोर्टल
        पर आधार डालकर देखना मुफ्त है, और CCRC की प्रक्रिया RSK में तय नियम से होती है।
      </Note>

      <Hd>किसान जो सवाल सबसे ज्यादा पूछते हैं</Hd>
      <div className="my-4 space-y-4">
        {FAQS.map((f) => (
          <div key={f.q} className="border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="bg-[var(--color-bg-alt)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text)]">
              {f.q}
            </div>
            <div className="px-4 py-3 text-sm leading-relaxed text-[var(--color-text)]">{f.a}</div>
          </div>
        ))}
      </div>

      <Hd>एक आखिरी बात</Hd>
      <p>
        नाम बदलने से किसान का हक नहीं बदलता, पर कागज की शर्तें बदल जाती हैं. और यही चीज लोगों को महंगी
        पड़ती है। जमीन-मालिक किसान के लिए साल में एक बार ई-केवाईसी और बैंक सीडिंग जांच लेना काफी है।
        बटाईदार के लिए एक काम और जुड़ जाता है, और वह सबसे जरूरी है: हर फसल मौसम में CCRC नया कराना। यह
        एक कागज तय करता है कि आपकी मेहनत सरकारी रिकॉर्ड में दिखेगी या नहीं।
      </p>

      <p className="text-xs text-[var(--color-text-muted)] italic">
        यह लेख किन चीजों पर टिका है. ₹20,000 का ढांचा (₹14,000 राज्य + ₹6,000 पीएम किसान) और तीन
        किस्तों की व्यवस्था राज्य सरकार की घोषणाओं पर आधारित समाचार कवरेज से; 20 जून 2026 की किस्त के
        ₹3,125.47 करोड़, 46,85,838 परिवार (45,69,817 जमीन-मालिक + 1,16,021 RoFR) और ₹7,000 का
        ₹5,000+₹2,000 विभाजन उसी दिन की रिपोर्टिंग से; 2 अगस्त 2025 की पहली किस्त तथा नवंबर-दिसंबर 2025
        की दूसरी किस्त (लगभग ₹3,135 करोड़, 46.85 लाख किसान) और मार्च 2026 की तीसरी किस्त के आंकड़े
        उपलब्ध कवरेज से; स्थिति देखने की प्रक्रिया, लाभार्थी सूची और हेल्पलाइन 155251 / 1902 आधिकारिक
        पोर्टल annadathasukhibhava.ap.gov.in से। पांच एकड़ की भूमि सीमा निजी स्रोतों में दर्ज है, इसलिए
        उसे सत्यापित तथ्य की तरह नहीं लिखा गया। अगली किस्त की कोई अनुमानित तारीख यहां नहीं दी गई है।
        (यह लेख{' '}
        {new Date(article.modifiedTime).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        })}{' '}
        की तारीख तक अपडेट किया गया है।)
      </p>

      <HindiRelatedFooter
        heading="आगे काम आने वाले लेख"
        links={[
        { href: '/articles/PmKisanMasterGuide2026', label: 'पीएम किसान की मास्टर गाइड (A से Z)' },
        { href: '/articles/PmKisanBeneficiaryList2026', label: 'लाभार्थी सूची में नाम कैसे देखें' },
        { href: '/rajya-yojana/annadata-sukhibhava-status-check-2026', label: 'Annadata Sukhibhava. Hinglish version' },
        { href: '/articles/hi/rajasthan-kisan-samman-nidhi', label: 'राजस्थान किसान सम्मान निधि. ₹9,000 का हिसाब' },
      ]}
      />
    </>
  );
}
