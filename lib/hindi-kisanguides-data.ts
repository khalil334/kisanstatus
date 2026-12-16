import { AUTHOR_NAME } from '@/lib/site-config';
import type { HindiArticle } from '@/lib/hindi-articles-data';

export const HINDI_KISANGUIDES_ARTICLES: readonly HindiArticle[] = [
  {
    slug: 'hi/tractor-subsidy',
    titleHi: 'ट्रैक्टर सब्सिडी: SMAM में 40-50% कैसे मिलती है, राज्यवार रास्ता',
    seoTitleHi: 'ट्रैक्टर सब्सिडी 2026-27: राज्यवार आवेदन',
    desc: 'कोई अलग PM Tractor Yojana नहीं है: SMAM/PM-RKVY और राज्य योजनाओं से 40-50% तक subsidy, cap, lottery/token और UP-बिहार-MP समेत राज्यवार portal का सच।',
    keywords: ['ट्रैक्टर सब्सिडी 2027', 'tractor subsidy state wise'],
    category: 'agri-business',
    publishedTime: '2026-08-09T00:42:08+03:00',
    modifiedTime: '2026-12-16T12:00:00+05:30',
    author: AUTHOR_NAME,
    component: 'TractorSubsidy2027StateWiseList',
    ogImage: '/images/articles/hindi-yojna/tractor-subsidy/tractor-kisan-khet.webp',
  },
  {
    slug: 'hi/namo-drone-didi-yojana',
    titleHi: 'नमो ड्रोन दीदी योजना: कोई form नहीं, रास्ता SHG से जाता है',
    seoTitleHi: 'नमो ड्रोन दीदी योजना: SHG चयन, ₹8 लाख',
    desc: 'नमो ड्रोन दीदी में online form नहीं है: चयन SHG से होता है। 80% subsidy (₹8 लाख तक), 15 दिन की training और कमाई का सच्चा हिसाब: पूरा रास्ता यहां पढ़िए।',
    keywords: [
      'नमो ड्रोन दीदी योजना',
      'namo drone didi yojana in hindi',
      'ड्रोन दीदी योजना form',
      'ड्रोन दीदी कैसे बने',
      'महिला स्वयं सहायता समूह ड्रोन',
      'drone didi training kitne din ki hai',
      'ड्रोन से spray का rate per acre',
      'namo drone didi subsidy 8 lakh',
    ],
    category: 'agri-business',
    publishedTime: '2026-08-15T20:50:23+05:30',
    modifiedTime: '2026-08-21T23:25:29+05:30',
    author: AUTHOR_NAME,
    component: 'NamoDroneDidiYojanaHindi',
    ogImage: '/images/articles/namo-drone-didi-yojana-shg-selection/drone-didi-spray-hero.webp',
    noindex: true,
  },
] as const;
