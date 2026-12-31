const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  generateEtags: true,
  trailingSlash: false,
  compress: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: 'https', hostname: '**.kisanstatus.com' },
      { protocol: 'https', hostname: 'kisanstatus.com' },
      { protocol: 'https', hostname: '**.googleusercontent.com' },
      { protocol: 'https', hostname: '**.fbcdn.net' },
      { protocol: 'https', hostname: 'images.pexels.com' },
    ],
    // Vercel image optimizer quota khatam honay par /_next/image 402 de raha tha
    // aur article tasveerein toot rahi theen. Originals pehle se webp hain,
    // is liye seedha public files serve karo.
    unoptimized: true,
  },

  turbopack: {
    resolveAlias: { '@': '.', '~': '.' },
  },

  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
    optimizePackageImports: [],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
    reactRemoveProperties: true,
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.kisanstatus.com' }],
        destination: 'https://kisanstatus.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'kisanstatus.vercel.app' }],
        destination: 'https://kisanstatus.com/:path*',
        permanent: true,
      },
      { source: '/en', destination: '/', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/feed', destination: '/rss.xml', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/articles/PmKisanBeneficiaryListVillageWise2026', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/new-registration', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-ekyc-online-2026', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-23vi-kist-2026-status-check', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-21vi-installment-status-check', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-land-seeding-status-check', destination: '/articles/PmKisanLandSeedingForm', permanent: true },
      { source: '/articles/pm-kisan-rejected-list-2026', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-payment-failed-status-2026', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/nano-dap-500ml-price-in-india-2026', destination: '/articles/NanoDap500mlPriceInIndia2026', permanent: true },
      { source: '/articles/nano-dap-price-in-india-2025', destination: '/articles/NanoDap500mlPriceInIndia2026', permanent: true },
      { source: '/articles/odisha-cm-kisan-yojana', destination: '/rajya-yojana/odisha-cm-kisan-status-check-2026', permanent: true },
      { source: '/articles/cm-kisan-status-rajasthan', destination: '/rajya-yojana/rajasthan-kisan-samman-nidhi-9000', permanent: true },
      { source: '/articles/nano-dap-price-500ml-2026', destination: '/articles/NanoDap500mlPriceInIndia2026', permanent: true },
      // GSC 2026-12-15: ye slug 929 impressions/0 clicks par 404 tha, asal page upar wala hai.
      { source: '/articles/nano-dap-fertilizer-price-india-2026', destination: '/articles/NanoDap500mlPriceInIndia2026', permanent: true },
      { source: '/articles/pm-kisan-21vi-kist-status-check-hindi', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      // Old Hindi URLs still collecting GSC impressions (2026-12-12 audit).
      { source: '/articles/hi/iffco-nano-dap-kharid', destination: '/articles/NanoDap500mlPriceInIndia2026', permanent: true },
      { source: '/articles/hi/msp-list', destination: '/articles/msp-list-2026-27', permanent: true },
      { source: '/articles/kisan-tractor-loan-2026', destination: '/articles/KisanTractorLoan2026', permanent: true },
      { source: '/articles/pm-kisan-mobile-number-change', destination: '/articles/PmKisanMobileNumberChangeUpdate', permanent: true },
      { source: '/articles/pm-kisan-mobile-number-change-2026', destination: '/articles/PmKisanMobileNumberChangeUpdate', permanent: true },
      { source: '/pm-kisan-21vi-installment-status-check', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-24vi-kist-2026', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-beneficiary-list-2026', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/articles/pm-kisan-beneficiary-list-village-wise-2026', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/articles/pm-kisan-complete-guide', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-name-correction-online-2026', destination: '/articles/PmKisanCorrectionForm2026', permanent: true },
      { source: '/articles/pmfby-crop-insurance-2026', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/articles/agristack-kya-hai', destination: '/articles/AgriStackKyaHai2026', permanent: true },
      { source: '/articles/agri-stack-kya-hai-2026', destination: '/articles/AgriStackKyaHai2026', permanent: true },
      { source: '/author', destination: '/about', permanent: true },
      { source: '/official-links', destination: '/contact', permanent: true },
      { source: '/beneficiary-list', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      // GSC redirect error 2026-12-14: /scheme/kcc was a live 404.
      { source: '/scheme/kcc', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      // GSC 404 samples checked live 2026-12-17: clear destinations only.
      { source: '/articles/kisan-credit-card-status', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/articles/pm-kisan-21st-kist-status', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/hi/pm-kisan', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      // GSC cleanup 2026-12-18: live 404 confirm, destinations live 200.
      { source: '/articles/pm-kisan-19vi-kist', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-old-news', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/yojana/fasal-bima-yojana', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/articles/loan/KisanCreditCardOnlineApply2026', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/articles/farming/pm-fme-yojana-food-processing', destination: '/articles/pm-fme-yojana-food-processing', permanent: true },
      { source: '/articles/farming/pm-matsya-sampada-yojana-fish-farming', destination: '/articles/pm-matsya-sampada-yojana-fish-farming', permanent: true },
      { source: '/articles/farming/silage-making-business-guide', destination: '/articles/silage-making-business-guide', permanent: true },
      { source: '/articles/farming/vermi-compost-business-guide', destination: '/articles/vermi-compost-business-guide', permanent: true },
      { source: '/articles/pm-kisan-maandhan-status-check-online', destination: '/maandhan/pm-kisan-maandhan-status-check-online', permanent: true },
      { source: '/calculator/farming-profit', destination: '/calculator/crop-profit', permanent: true },
      { source: '/calculator/kisan-loan-emi', destination: '/calculator/kcc-loan-emi', permanent: true },
      { source: '/pm-kisan', destination: '/', permanent: true },
      { source: '/agristack-kya-hai', destination: '/articles/AgriStackKyaHai2026', permanent: true },
      { source: '/kisan-rin-kaha-se-le-2026', destination: '/articles/KisanRinKahaSeLe2026', permanent: true },
      { source: '/beneficiary-list/jammu-and-kashmir', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      {
        source: '/beneficiary-list/:slug((?!PmKisanBeneficiaryList2026).*)',
        destination: '/articles/PmKisanBeneficiaryList2026',
        permanent: true,
      },
      { source: '/pm-kisan-beneficiary-status', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/pm-kisan-beneficiary-list', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/pm-kisan-kyc-csc', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/pm-kisan-status', destination: '/calculator/quick-status-check', permanent: true },
      { source: '/speed-insights', destination: '/', permanent: true },
      { source: '/kisan-status', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-24vi-kist', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-ekyc-kaise-karein', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/articles/pm-kisan-ekyc-kaise-kare', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/articles/pm-kisan-beneficiary-list', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/articles/pm-kisan-21vi-kist-date', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-status-check-2026', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/PmKisan26viKist', destination: '/articles/PmKisan25viKist2027', permanent: true },
      { source: '/rajya-yojana/krishak-unnati-yojana-status-check-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/rajya-yojana/krishak-bandhu-status-check-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/rajya-yojana/bihar-kisan-registration-status-check-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/rajya-yojana/meri-fasal-mera-byora-status-check-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/rajya-yojana/up-kisan-karj-rahat-list-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/rajya-yojana/ikhedut-portal-status-check-2026', destination: '/rajya-yojana/state-kisan-yojana-list-all-states-2026', permanent: true },
      { source: '/articles/hi/krishak-unnati-yojana-status', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/krishak-bandhu-status', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/bihar-kisan-registration-status', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/meri-fasal-mera-byora-status', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/up-kisan-karj-rahat-list', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/ikhedut-portal-status', destination: '/articles/hi/state-kisan-yojana-list', permanent: true },
      { source: '/articles/hi/helpline-shikayat', destination: '/articles/hi/pm-kisan-helpline-155261', permanent: true },
      { source: '/articles/hi/karj-mafi-list', destination: '/articles/hi/kisan-karj-mafi-list', permanent: true },

      { source: '/articles/pm-kisan-problems-solution-guide-2026', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-correction-deactivate-block-guide-2026', destination: '/articles/PmKisanCorrectionForm2026', permanent: true },
      { source: '/articles/pm-kisan-status-check-online-2026-complete-guide', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/kisan-rin-kaha-se-le-2026', destination: '/articles/KisanRinKahaSeLe2026', permanent: true },
      { source: '/articles/pm-kisan-registration-online-2026', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/articles/pm-kisan-installment-history-check-online', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/articles/pm-kisan-land-seeding-status', destination: '/articles/PmKisanLandSeedingForm', permanent: true },
      { source: '/articles/category/registration', destination: '/articles/category/status-check', permanent: true },
      { source: '/articles/category/ekyc', destination: '/articles/category/status-check', permanent: true },

      // Spam-hit recovery: 18-Aug duplicate of the proven FTO article
      // (28 clicks / 3,492 impressions) folded into the original.
      // Ref: docs/spam-hit/04-page-level-audit.md
      { source: '/articles/fto-status-check-paisa-kab-aayega', destination: '/articles/pm-kisan-fto-generated-ka-matlab-kya-hai', permanent: true },

      // GSC indexing cleanup 2026-12-14: legacy WordPress-era slugs and
      // old scheme URLs that still collect impressions but return 404.
      // Targets verified live 2026-12-14. wp-json/wp-admin junk left as-is.
      { source: '/pm-kisan-21st-installment-status', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-22nd-installment-status', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-23rd-installment-status', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-24th-installment-status', destination: '/articles/PmKisan24viKist2026', permanent: true },
      { source: '/pm-kisan-25th-installment-status', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-25th-installment', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-25vi-kist', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/pm-kisan-yojana', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      // GSC crawled-not-indexed 2026-12-19: ye Hindi slug live 404 tha, asal guide Master Guide hai.
      { source: '/articles/hi/pm-kisan-yojana', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/pm-kisan-status-check', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/articles/pm-kisan-status-check', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/articles/pm-kisan-beneficiary-status-check', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/pm-kisan-status-check-online', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/pm-kisan-beneficiary-status-check', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/pm-kisan-ekyc', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/pm-kisan-e-kyc', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/pm-kisan-ekyc-online', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/pm-kisan-ekyc-status', destination: '/articles/PmKisanEkycOnline2026', permanent: true },
      { source: '/pm-kisan-registration', destination: '/articles/hi/nayi-registration', permanent: true },
      { source: '/pm-kisan-new-registration', destination: '/articles/hi/nayi-registration', permanent: true },
      { source: '/pm-kisan-apply-online', destination: '/articles/hi/nayi-registration', permanent: true },
      { source: '/pm-kisan-online-apply', destination: '/articles/hi/nayi-registration', permanent: true },
      { source: '/pm-kisan-beneficiary-list-check', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/beneficiary-list-check', destination: '/articles/PmKisanBeneficiaryList2026', permanent: true },
      { source: '/kisan-credit-card-apply-online', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/kisan-credit-card-online-apply', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/kcc-apply-online', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/scheme/kcc/apply-online', destination: '/articles/KisanCreditCardOnlineApply2026', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms-of-service', permanent: true },
      { source: '/terms', destination: '/terms-of-service', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/category/pm-kisan', destination: '/articles/category/status-check', permanent: true },
      { source: '/category/:path*', destination: '/articles', permanent: true },
      { source: '/author/:slug((?!manish-kumar).*)', destination: '/about', permanent: true },
      { source: '/tag/:path*', destination: '/articles', permanent: true },
      { source: '/page/:num(\\d+)', destination: '/articles', permanent: true },
      { source: '/scheme/pm-kisan/status-check', destination: '/articles/hi/status-check-mobile-se', permanent: true },
      { source: '/scheme/pm-kisan', destination: '/articles/PmKisanMasterGuide2026', permanent: true },
      { source: '/scheme/pm-fasal-bima', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/hindi/scheme/pm-kisan', destination: '/articles/hi/pm-kisan-25vi-kist', permanent: true },
      { source: '/hindi/scheme/pm-fasal-bima', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/scheme', destination: '/yojana', permanent: true },
      { source: '/mandi', destination: '/articles/mandi-bhav-today', permanent: true },
      { source: '/mandi/:path*', destination: '/articles/mandi-bhav-today', permanent: true },
      { source: '/pmfby', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/fasal-bima', destination: '/articles/PmfbyCropInsurance2026', permanent: true },
      { source: '/hindi', destination: '/articles/hi', permanent: true },
      { source: '/hi', destination: '/articles/hi', permanent: true },
      {
        source: '/',
        has: [{ type: 'query', key: 's' }],
        destination: '/articles',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://vitals.vercel-insights.com; frame-src https://www.googletagmanager.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests",
          },
        ],
      },
      {
        source: '/',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/about',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/contact',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/privacy-policy',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/disclaimer',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/calculator/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' }],
      },
      {
        source: '/search',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/articles/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, s-maxage=31536000, immutable' }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  webpack: (config, { isServer }) => {
    if (!isServer && process.env.ANALYZE === 'true') {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(new BundleAnalyzerPlugin({ analyzerMode: 'static', openAnalyzer: false }));
    }
    return config;
  },
};

module.exports = nextConfig;
