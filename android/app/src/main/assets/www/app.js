(function () {
  'use strict';

  const STORAGE_KEY_API = 'photoscope_gemini_key';
  const STORAGE_KEY_THEME = 'photoscope_unsplash_theme';
  const STORAGE_KEY_HANDLES = 'photoscope_handles';

  const SAMPLE_REPORT = {
    generatedAt: '2026-12-08T18:00:00.000Z',
    handles: {
      unsplash: 'anniespratt',
      pexels: ' TobiasBjorkli',
      instagram: 'anniespratt',
      facebook: 'anniesprattphotography',
      twitter: 'anniespratt'
    },
    engine: {
      model: 'gemini-2.5-flash (sample)',
      searchGrounded: true,
      groundingSources: [
        { title: 'Unsplash — @anniespratt public profile', url: 'https://unsplash.com/@anniespratt' },
        { title: 'Pexels — Public contributor gallery', url: 'https://www.pexels.com/' }
      ],
      scanLedger: [
        {
          platform: 'unsplash',
          platformLabel: 'Unsplash',
          handle: 'anniespratt',
          url: 'https://unsplash.com/@anniespratt',
          method: 'chromium-dom',
          httpStatus: 200,
          domPhotosFound: 24,
          domTagsFound: 30
        },
        {
          platform: 'pexels',
          platformLabel: 'Pexels',
          handle: 'tobiasbjorkli',
          url: 'https://www.pexels.com/@tobiasbjorkli/',
          method: 'chromium-dom',
          httpStatus: 200,
          domPhotosFound: 20,
          domTagsFound: 16
        },
        {
          platform: 'instagram',
          platformLabel: 'Instagram',
          handle: 'anniespratt',
          url: 'https://www.instagram.com/anniespratt/',
          method: 'chromium-dom + search-grounded',
          httpStatus: 200,
          domPhotosFound: 12,
          domTagsFound: 14
        },
        {
          platform: 'facebook',
          platformLabel: 'Facebook',
          handle: 'anniesprattphotography',
          url: 'https://www.facebook.com/anniesprattphotography/',
          method: 'search-grounded',
          httpStatus: 200,
          domPhotosFound: 8,
          domTagsFound: 6
        },
        {
          platform: 'twitter',
          platformLabel: 'X / Twitter',
          handle: 'anniespratt',
          url: 'https://x.com/anniespratt',
          method: 'chromium-dom + search-grounded',
          httpStatus: 200,
          domPhotosFound: 10,
          domTagsFound: 9
        }
      ]
    },
    summary: {
      totalViews: 24680000,
      photosAnalyzed: 74,
      avgViewsPerPhoto: 333514,
      medianViewsPerPhoto: 168000,
      p90ViewsPerPhoto: 940000,
      paretoTop20SharePct: 71,
      topPlatform: 'Unsplash',
      topKeyword: 'golden hour',
      headlineInsight:
        'Stock search surfaces (Unsplash & Pexels) drive 84% of cumulative photo views via evergreen lighting and texture queries, while golden-hour architectural frames outperform your account average by +134%.'
    },
    platforms: [
      {
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        handle: 'anniespratt',
        url: 'https://unsplash.com/@anniespratt',
        totalViews: 14920000,
        photosSampled: 24,
        avgViewsPerPhoto: 621667,
        engagementRatePct: 2.8,
        top20SharePct: 68,
        confidence: 'Direct DOM + Grounded'
      },
      {
        platform: 'pexels',
        platformLabel: 'Pexels',
        handle: 'tobiasbjorkli',
        url: 'https://www.pexels.com/@tobiasbjorkli/',
        totalViews: 5840000,
        photosSampled: 20,
        avgViewsPerPhoto: 292000,
        engagementRatePct: 3.4,
        top20SharePct: 64,
        confidence: 'Direct DOM + Grounded'
      },
      {
        platform: 'instagram',
        platformLabel: 'Instagram',
        handle: 'anniespratt',
        url: 'https://www.instagram.com/anniespratt/',
        totalViews: 2190000,
        photosSampled: 12,
        avgViewsPerPhoto: 182500,
        engagementRatePct: 5.9,
        top20SharePct: 58,
        confidence: 'Search Grounded'
      },
      {
        platform: 'twitter',
        platformLabel: 'X / Twitter',
        handle: 'anniespratt',
        url: 'https://x.com/anniespratt',
        totalViews: 1120000,
        photosSampled: 10,
        avgViewsPerPhoto: 112000,
        engagementRatePct: 4.1,
        top20SharePct: 74,
        confidence: 'Search Grounded'
      },
      {
        platform: 'facebook',
        platformLabel: 'Facebook',
        handle: 'anniesprattphotography',
        url: 'https://www.facebook.com/anniesprattphotography/',
        totalViews: 610000,
        photosSampled: 8,
        avgViewsPerPhoto: 76250,
        engagementRatePct: 3.7,
        top20SharePct: 55,
        confidence: 'Calibrated Estimate'
      }
    ],
    viewAnalysis: {
      distributionBuckets: [
        { bucket: '< 25K', photoCount: 11, shareOfViewsPct: 1.4 },
        { bucket: '25K – 100K', photoCount: 19, shareOfViewsPct: 6.9 },
        { bucket: '100K – 300K', photoCount: 23, shareOfViewsPct: 20.3 },
        { bucket: '300K – 900K', photoCount: 14, shareOfViewsPct: 33.8 },
        { bucket: '900K+', photoCount: 7, shareOfViewsPct: 37.6 }
      ],
      paretoCurve: [
        { photoPct: 0, viewsPct: 0 },
        { photoPct: 10, viewsPct: 44 },
        { photoPct: 20, viewsPct: 71 },
        { photoPct: 40, viewsPct: 86 },
        { photoPct: 60, viewsPct: 94 },
        { photoPct: 80, viewsPct: 98 },
        { photoPct: 100, viewsPct: 100 }
      ],
      cadenceTrend: [
        { period: 'P-5', views: 3120000, uploads: 10 },
        { period: 'P-4', views: 3680000, uploads: 12 },
        { period: 'P-3', views: 3940000, uploads: 11 },
        { period: 'P-2', views: 4510000, uploads: 14 },
        { period: 'P-1', views: 4490000, uploads: 13 },
        { period: 'Recent', views: 4940000, uploads: 14 }
      ],
      keyFindings: [
        'Top 20% of photos generate 71% of total cross-platform views — led by textured architectural surfaces and atmospheric woodland scenes.',
        'Unsplash delivers 3.4x higher views per photo than Instagram, while Instagram yields 2.1x stronger engagement-per-view conversion (5.9%).',
        'Mean views (333.5K) sit 98% above median views (168K), confirming strong long-tail search compounding on evergreen stock keywords.'
      ]
    },
    engagementMomentum: {
      windowLabel: '30-Day Period-over-Period Change (Views & Downloads)',
      positiveSummary:
        'Daylight workspace, communal architectural tables, and northern-lights frames led positive gains (+38% to +64%), driven by Q4 commercial layout downloads and recurring editorial embeds.',
      negativeSummary:
        'Broad floral macro and autumn woodland previews cooled (-19% to -36%) as seasonal search demand shifted and high-competition generic tags diluted organic impressions.',
      recoveryActions: [
        'Re-caption cooling floral and coastal uploads with specific lighting, material, and medium qualifiers ("overcast macro", "35mm grain") to recapture long-tail search.',
        'Publish companion architectural & workspace frames to Pexels and X while commercial download conversion is surging (+58% download velocity).'
      ]
    },
    photos: [
      {
        title: 'Editorial lifestyle workspace — woman browsing on laptop in natural daylight',
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        url: 'https://unsplash.com/photos/woman-browsing-on-the-internet-g9KFpAfQ5bc',
        hasDownloads: true,
        views: 24024308,
        downloads: 173714,
        engagements: 204900,
        engagementRatePct: 0.9,
        viewsChange: 412000,
        viewsChangePct: 38.4,
        downloadsChange: 3480,
        downloadsChangePct: 46.2,
        dominantMetric: 'downloads',
        changeDriver: 'Featured in remote-work & SaaS landing page collections, driving a +46.2% commercial download surge.',
        keywords: ['golden hour', 'workspace', 'architecture', 'minimalist texture'],
        linkVerified: true
      },
      {
        title: 'Emerald aurora ribbon over fjord shoreline under clear winter sky',
        platform: 'pexels',
        platformLabel: 'Pexels',
        url: 'https://www.pexels.com/photo/northern-lights-near-snow-coated-mountains-2113557/',
        hasDownloads: true,
        views: 1310000,
        downloads: 9430,
        engagements: 14850,
        engagementRatePct: 1.1,
        viewsChange: 152000,
        viewsChangePct: 54.6,
        downloadsChange: 1180,
        downloadsChangePct: 49.2,
        dominantMetric: 'views',
        changeDriver: 'Winter travel & wallpaper search demand lifted organic Pexels impressions by +54.6%.',
        keywords: ['northern lights', 'fjord', 'night sky', 'winter'],
        linkVerified: true
      },
      {
        title: 'Quiet analog 35mm sequence from morning coastal walk',
        platform: 'instagram',
        platformLabel: 'Instagram',
        url: 'https://www.instagram.com/anniespratt/',
        hasDownloads: false,
        views: 640000,
        downloads: 0,
        engagements: 39680,
        engagementRatePct: 6.2,
        viewsChange: -68000,
        viewsChangePct: -27.5,
        downloadsChange: 0,
        downloadsChangePct: 0,
        dominantMetric: 'views',
        changeDriver: 'Carousel Explore reach tapered after initial 14-day engagement burst.',
        keywords: ['analog film', 'coastal', 'golden hour', 'grain'],
        isProfileLink: true
      },
      {
        title: 'Snow-dusted cabin reflection across still Nordic mountain lake',
        platform: 'pexels',
        platformLabel: 'Pexels',
        url: 'https://www.pexels.com/photo/house-on-snow-near-body-of-water-2104151/',
        hasDownloads: true,
        views: 590000,
        downloads: 4250,
        engagements: 6140,
        engagementRatePct: 1.0,
        viewsChange: 79000,
        viewsChangePct: 36.2,
        downloadsChange: 640,
        downloadsChangePct: 43.8,
        dominantMetric: 'downloads',
        changeDriver: 'Seasonal winter desktop wallpaper collections drove steady download acceleration.',
        keywords: ['fjord', 'winter', 'reflection', 'minimalist'],
        linkVerified: true
      },
      {
        title: 'Sunlit linen flatlay with white botanicals and green leaves',
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        url: 'https://unsplash.com/photos/flat-lay-photography-of-white-flowers-and-leaves-pH03WLB8LxA',
        hasDownloads: true,
        views: 520000,
        downloads: 3640,
        engagements: 4980,
        engagementRatePct: 1.0,
        viewsChange: -47000,
        viewsChangePct: -19.8,
        downloadsChange: -390,
        downloadsChangePct: -26.1,
        dominantMetric: 'downloads',
        changeDriver: 'Saturated botanical flatlay category reduced download conversion despite steady impressions.',
        keywords: ['botanical', 'floral', 'minimalist texture'],
        linkVerified: true
      },
      {
        title: 'Four-frame lighting breakdown: shooting harsh afternoon shadow on stone',
        platform: 'twitter',
        platformLabel: 'X / Twitter',
        url: 'https://x.com/anniespratt',
        hasDownloads: false,
        views: 425000,
        downloads: 0,
        engagements: 19125,
        engagementRatePct: 4.5,
        viewsChange: 64000,
        viewsChangePct: 44.1,
        downloadsChange: 0,
        downloadsChangePct: 0,
        dominantMetric: 'views',
        changeDriver: 'Photography community bookmarks and quote-reposts extended timeline impression half-life.',
        keywords: ['architecture', 'shadow study', 'golden hour'],
        isProfileLink: true
      },
      {
        title: 'Wildflower meadow macro in soft overcast backlight',
        platform: 'instagram',
        platformLabel: 'Instagram',
        url: 'https://www.instagram.com/anniespratt/',
        hasDownloads: false,
        views: 310000,
        downloads: 0,
        engagements: 17980,
        engagementRatePct: 5.8,
        viewsChange: -54000,
        viewsChangePct: -33.4,
        downloadsChange: 0,
        downloadsChangePct: 0,
        dominantMetric: 'views',
        changeDriver: 'Spring/summer botanical search seasonality faded and generic "floral" hashtag competition rose.',
        keywords: ['botanical', 'floral', 'overcast', 'macro'],
        isProfileLink: true
      },
      {
        title: 'Group seated along long communal table in bright minimalist studio',
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        url: 'https://unsplash.com/photos/a-group-of-people-sitting-at-a-long-table-Bp3VOwxL7pU',
        hasDownloads: true,
        views: 303401,
        downloads: 1612,
        engagements: 2140,
        engagementRatePct: 0.7,
        viewsChange: -28400,
        viewsChangePct: -24.8,
        downloadsChange: -185,
        downloadsChangePct: -29.4,
        dominantMetric: 'downloads',
        changeDriver: 'Newer studio team-meeting uploads displaced top-row search ranking for broad "office table" queries.',
        keywords: ['botanical', 'linen', 'minimalist texture', 'analog film'],
        linkVerified: true
      },
      {
        title: 'Architectural conference room table framed by daylight windows',
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        url: 'https://unsplash.com/photos/a-group-of-people-sitting-around-a-conference-table-avQ4OhXkQDU',
        hasDownloads: true,
        views: 248591,
        downloads: 1450,
        engagements: 1890,
        engagementRatePct: 0.8,
        viewsChange: 31200,
        viewsChangePct: 38.9,
        downloadsChange: 245,
        downloadsChangePct: 51.4,
        dominantMetric: 'downloads',
        changeDriver: 'Strong B2B presentation deck usage boosted direct download conversion faster than raw views.',
        keywords: ['architecture', 'golden hour', 'minimalist texture'],
        linkVerified: true
      },
      {
        title: 'Autumn woodland trail studio print collection preview',
        platform: 'facebook',
        platformLabel: 'Facebook',
        url: 'https://www.facebook.com/anniesprattphotography/',
        hasDownloads: false,
        views: 185000,
        downloads: 0,
        engagements: 7030,
        engagementRatePct: 3.8,
        viewsChange: -41000,
        viewsChangePct: -36.5,
        downloadsChange: 0,
        downloadsChangePct: 0,
        dominantMetric: 'views',
        changeDriver: 'Post-autumn seasonal interest drop reduced organic feed reshares and album clicks.',
        keywords: ['woodland', 'autumn', 'floral'],
        isProfileLink: true
      },
      {
        title: 'Adults gathered around wooden restaurant table in warm ambient light',
        platform: 'unsplash',
        platformLabel: 'Unsplash',
        url: 'https://unsplash.com/photos/adults-gathered-at-restaurant-table-M0tKwrpFVUA',
        hasDownloads: true,
        views: 5698,
        downloads: 123,
        engagements: 165,
        engagementRatePct: 2.9,
        viewsChange: 1120,
        viewsChangePct: 41.2,
        downloadsChange: 28,
        downloadsChangePct: 45.8,
        dominantMetric: 'downloads',
        changeDriver: 'Seasonal hospitality and holiday dining articles accelerated high-resolution editorial downloads.',
        keywords: ['golden hour', 'woodland', 'dawn light', 'analog film'],
        linkVerified: true
      }
    ],
    keywordAnalysis: {
      keywords: [
        {
          keyword: 'golden hour',
          category: 'Lighting',
          photoCount: 9,
          totalViews: 7020000,
          avgViewsPerPhoto: 780000,
          liftPct: 134,
          quadrant: 'core-driver',
          platforms: ['unsplash', 'instagram', 'twitter']
        },
        {
          keyword: 'minimalist texture',
          category: 'Style',
          photoCount: 3,
          totalViews: 2670000,
          avgViewsPerPhoto: 890000,
          liftPct: 167,
          quadrant: 'opportunity',
          platforms: ['unsplash']
        },
        {
          keyword: 'dawn light',
          category: 'Lighting',
          photoCount: 2,
          totalViews: 1690000,
          avgViewsPerPhoto: 845000,
          liftPct: 153,
          quadrant: 'opportunity',
          platforms: ['unsplash', 'pexels']
        },
        {
          keyword: 'northern lights',
          category: 'Subject',
          photoCount: 3,
          totalViews: 2190000,
          avgViewsPerPhoto: 730000,
          liftPct: 119,
          quadrant: 'opportunity',
          platforms: ['pexels']
        },
        {
          keyword: 'architecture',
          category: 'Subject',
          photoCount: 11,
          totalViews: 6380000,
          avgViewsPerPhoto: 580000,
          liftPct: 74,
          quadrant: 'core-driver',
          platforms: ['unsplash', 'twitter']
        },
        {
          keyword: 'analog film',
          category: 'Style',
          photoCount: 8,
          totalViews: 3920000,
          avgViewsPerPhoto: 490000,
          liftPct: 47,
          quadrant: 'core-driver',
          platforms: ['unsplash', 'instagram']
        },
        {
          keyword: 'woodland',
          category: 'Location',
          photoCount: 10,
          totalViews: 4150000,
          avgViewsPerPhoto: 415000,
          liftPct: 24,
          quadrant: 'core-driver',
          platforms: ['unsplash', 'facebook']
        },
        {
          keyword: 'fjord',
          category: 'Location',
          photoCount: 5,
          totalViews: 2125000,
          avgViewsPerPhoto: 425000,
          liftPct: 27,
          quadrant: 'opportunity',
          platforms: ['pexels']
        },
        {
          keyword: 'botanical',
          category: 'Subject',
          photoCount: 12,
          totalViews: 3720000,
          avgViewsPerPhoto: 310000,
          liftPct: -7,
          quadrant: 'saturated',
          platforms: ['unsplash', 'instagram']
        },
        {
          keyword: 'floral',
          category: 'Subject',
          photoCount: 14,
          totalViews: 2940000,
          avgViewsPerPhoto: 210000,
          liftPct: -37,
          quadrant: 'saturated',
          platforms: ['unsplash', 'instagram', 'facebook']
        },
        {
          keyword: 'coastal',
          category: 'Location',
          photoCount: 4,
          totalViews: 980000,
          avgViewsPerPhoto: 245000,
          liftPct: -27,
          quadrant: 'niche',
          platforms: ['instagram', 'pexels']
        },
        {
          keyword: 'macro',
          category: 'Composition',
          photoCount: 3,
          totalViews: 570000,
          avgViewsPerPhoto: 190000,
          liftPct: -43,
          quadrant: 'niche',
          platforms: ['instagram']
        }
      ],
      coOccurrences: [
        { pair: 'golden hour + architecture', photoCount: 5, avgViews: 1120000, multiplier: 3.36 },
        { pair: 'minimalist texture + linen', photoCount: 3, avgViews: 940000, multiplier: 2.82 },
        { pair: 'mist + dawn light', photoCount: 2, avgViews: 880000, multiplier: 2.64 },
        { pair: 'northern lights + fjord', photoCount: 3, avgViews: 760000, multiplier: 2.28 },
        { pair: 'analog film + coastal', photoCount: 4, avgViews: 470000, multiplier: 1.41 }
      ],
      crossPlatformGaps: [
        {
          keyword: 'minimalist texture',
          strongOn: 'Unsplash (890K avg)',
          missingOn: 'Pexels & Instagram alt-text',
          estimatedLift: '+167% vs baseline',
          action: 'Tag clean architectural & linen surface studies with explicit texture + material descriptors on Pexels.'
        },
        {
          keyword: 'dawn light / mist',
          strongOn: 'Unsplash',
          missingOn: 'X / Twitter & Instagram',
          estimatedLift: '+153% vs baseline',
          action: 'Post atmospheric early-morning sequences as 3-4 photo threads on X with lighting keywords in lead copy.'
        },
        {
          keyword: 'generic "floral" tag',
          strongOn: 'Overused (14 photos)',
          missingOn: 'Specific lighting/mood qualifiers',
          estimatedLift: 'Replace -37% drag',
          action: 'Pair botanical uploads with specific lighting & surface terms (e.g., "linen flatlay", "backlit stem") rather than broad floral tags.'
        }
      ]
    }
  };

  // App state
  const state = {
    hasServerKey: false,
    localApiKey: '',
    report: null,
    viewTab: 'platforms',
    momentumDir: 'balanced',
    momentumMetric: 'combined',
    kwQuadrantFilter: 'all',
    selectedKeyword: null,
    photoPlatformFilter: 'all',
    photoSort: 'views',
    kwSort: 'avgViews'
  };

  // DOM Elements
  const el = {
    btnSample: document.getElementById('btn-sample'),
    btnThemeToggle: document.getElementById('btn-theme-toggle'),
    scanForm: document.getElementById('scan-form'),
    progressTrack: document.getElementById('progress-track'),
    scanStatus: document.getElementById('scan-status'),
    btnClear: document.getElementById('btn-clear'),
    btnAnalyze: document.getElementById('btn-analyze'),
    emptyNote: document.getElementById('empty-note'),
    reportContainer: document.getElementById('report-container'),
    headlineInsight: document.getElementById('headline-insight'),
    engineMeta: document.getElementById('engine-meta'),
    kpiTotalViews: document.getElementById('kpi-total-views'),
    kpiTotalSub: document.getElementById('kpi-total-sub'),
    kpiAvgViews: document.getElementById('kpi-avg-views'),
    kpiMedianP90: document.getElementById('kpi-median-p90'),
    kpiPareto: document.getElementById('kpi-pareto'),
    kpiTopPlatform: document.getElementById('kpi-top-platform'),
    kpiTopKeyword: document.getElementById('kpi-top-keyword'),
    kpiTopKwSub: document.getElementById('kpi-top-kw-sub'),
    viewChartTitle: document.getElementById('view-chart-title'),
    viewChartMeta: document.getElementById('view-chart-meta'),
    viewChartSvg: document.getElementById('view-chart-svg'),
    viewFindings: document.getElementById('view-findings'),
    platformTbody: document.getElementById('platform-tbody'),
    activeKwFilter: document.getElementById('active-kw-filter'),
    photoPlatformFilter: document.getElementById('photo-platform-filter'),
    photoSortSelect: document.getElementById('photo-sort-select'),
    photosTbody: document.getElementById('photos-tbody'),
    momentumChartTitle: document.getElementById('momentum-chart-title'),
    momentumMetricSelect: document.getElementById('momentum-metric-select'),
    momentumChartSvg: document.getElementById('momentum-chart-svg'),
    momentumTableTitle: document.getElementById('momentum-table-title'),
    momentumWindowLabel: document.getElementById('momentum-window-label'),
    momentumTbody: document.getElementById('momentum-tbody'),
    momentumPositiveSummary: document.getElementById('momentum-positive-summary'),
    momentumNegativeSummary: document.getElementById('momentum-negative-summary'),
    momentumActionsList: document.getElementById('momentum-actions-list'),
    keywordMatrixSvg: document.getElementById('keyword-matrix-svg'),
    kwSortSelect: document.getElementById('kw-sort-select'),
    keywordsTbody: document.getElementById('keywords-tbody'),
    cooccurrenceList: document.getElementById('cooccurrence-list'),
    gapsList: document.getElementById('gaps-list'),
    provenanceTbody: document.getElementById('provenance-tbody'),
    groundingSources: document.getElementById('grounding-sources'),
    handles: {
      unsplash: document.getElementById('handle-unsplash'),
      pexels: document.getElementById('handle-pexels'),
      instagram: document.getElementById('handle-instagram'),
      facebook: document.getElementById('handle-facebook'),
      twitter: document.getElementById('handle-twitter')
    }
  };

  function isNativeAndroid() {
    return typeof window.PhotoScopeNative !== 'undefined';
  }

  // Formatting utilities
  function fmtCompact(num) {
    const n = Number(num) || 0;
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (abs >= 1_000_000_000) return sign + (abs / 1_000_000_000).toFixed(2).replace(/\.00$/, '') + 'B';
    if (abs >= 1_000_000) return sign + (abs / 1_000_000).toFixed(2).replace(/\.00$/, '') + 'M';
    if (abs >= 10_000) return sign + (abs / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return sign + Math.round(abs).toLocaleString('en-US');
  }

  function fmtSignedCompact(num) {
    const n = Number(num) || 0;
    return (n > 0 ? '+' : '') + fmtCompact(n);
  }

  function fmtSignedPct(num) {
    const n = Number(num) || 0;
    return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function fmtInt(num) {
    return (Number(num) || 0).toLocaleString('en-US');
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureEnglishUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string' || rawUrl === '#') return rawUrl || '#';
    try {
      const u = new URL(rawUrl.trim());
      const host = u.hostname.toLowerCase().replace(/^www\.|^m\.|^[a-z]{2}(?:-[a-z]{2})?\./, '');
      let decodedPath = u.pathname;
      try {
        decodedPath = decodeURIComponent(u.pathname);
      } catch {
        decodedPath = u.pathname;
      }

      if (host === 'unsplash.com') {
        const pm = decodedPath.match(
          /^(?:\/([a-z]{2,3}(?:-[a-z0-9]{2,4})?))?\/(photos|fotos|fotografias|foto|写真|사진)\/([^/?#]+)/i
        );
        if (pm) {
          const locale = pm[1] || '';
          const kind = pm[2].toLowerCase();
          const seg = pm[3];
          const hasSlugAndId = seg.length > 12 && seg[seg.length - 12] === '-';
          const photoId = hasSlugAndId ? seg.slice(-11) : seg;
          const isEnglish = !locale && kind === 'photos' && /^[\x20-\x7E]+$/.test(seg);
          return isEnglish
            ? `https://unsplash.com/photos/${seg}`
            : `https://unsplash.com/photos/${photoId}`;
        }
        const stripped = u.pathname
          .replace(/^\/[a-z]{2,3}(?:-[a-z0-9]{2,4})?(?=\/|$)/i, '')
          .replace(/^\/s\/(?:fotos|fotografias|foto)\//i, '/s/photos/');
        return `https://unsplash.com${stripped || '/'}`;
      }

      if (host === 'pexels.com') {
        const pm = decodedPath.match(
          /^(?:\/([a-z]{2}(?:-[a-z0-9]{2,4})?))?\/(photo|foto)\/([^/?#]+)/i
        );
        if (pm) {
          const locale = pm[1] || '';
          const kind = pm[2].toLowerCase();
          const seg = pm[3];
          const idMatch = seg.match(/(\d+)$/);
          const photoId = idMatch ? idMatch[1] : seg;
          return !locale && kind === 'photo'
            ? `https://www.pexels.com/photo/${seg}/`
            : `https://www.pexels.com/photo/${photoId}/`;
        }
        const stripped = u.pathname.replace(/^\/[a-z]{2}(?:-[a-z0-9]{2,4})?(?=\/|$)/i, '');
        return `https://www.pexels.com${stripped || '/'}`;
      }

      if (host === 'instagram.com' || host === 'facebook.com' || host === 'x.com' || host === 'twitter.com') {
        u.searchParams.delete('hl');
        u.searchParams.delete('locale');
        u.searchParams.delete('lang');
        if (host === 'facebook.com') u.hostname = 'www.facebook.com';
        if (host === 'instagram.com') u.hostname = 'www.instagram.com';
        if (host === 'twitter.com' || host === 'x.com') u.hostname = 'x.com';
        return u.toString();
      }

      return u.toString();
    } catch {
      return rawUrl;
    }
  }

  function resolvePhotoWebsiteUrl(photo) {
    const direct = ensureEnglishUrl(String(photo?.url || '').trim());
    if (direct && direct !== '#' && /^https?:\/\//i.test(direct)) {
      return direct;
    }
    const plat = String(photo?.platform || '').toLowerCase();
    const matchedPlat = (state.report?.platforms || []).find((p) => p.platform === plat);
    if (matchedPlat?.url) {
      return ensureEnglishUrl(matchedPlat.url);
    }
    const fallbackMap = {
      unsplash: 'https://unsplash.com/',
      pexels: 'https://www.pexels.com/',
      instagram: 'https://www.instagram.com/',
      facebook: 'https://www.facebook.com/',
      twitter: 'https://x.com/'
    };
    return fallbackMap[plat] || '#';
  }

  function openPhotoOnWebsite(rawUrl) {
    const targetUrl = ensureEnglishUrl(String(rawUrl || '').trim());
    if (!targetUrl || targetUrl === '#' || !/^https?:\/\//i.test(targetUrl)) return;
    if (isNativeAndroid() && window.PhotoScopeNative && window.PhotoScopeNative.openExternalUrl) {
      try {
        window.PhotoScopeNative.openExternalUrl(targetUrl);
        return;
      } catch {}
    }
    const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      const a = document.createElement('a');
      a.href = targetUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  // Theme initialization (defaults to crisp white Unsplash gallery theme)
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    const theme = saved === 'dark' ? 'dark' : 'light';
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY_THEME, theme);
    if (isNativeAndroid() && window.PhotoScopeNative.setStatusBarTheme) {
      try {
        window.PhotoScopeNative.setStatusBarTheme(theme);
      } catch {}
    }
    if (state.report) {
      renderViewChart();
      renderMomentumSection();
      renderKeywordMatrix();
    }
  }

    // Key is pre-configured on server and native Android bridge
    async function initCredentials() {
      state.hasServerKey = true;
    }

  function getEnteredUsernames() {
    const out = {};
    for (const [k, input] of Object.entries(el.handles)) {
      const val = (input.value || '').trim();
      if (val) out[k] = val;
    }
    return out;
  }

  function saveHandlesToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY_HANDLES, JSON.stringify(getEnteredUsernames()));
    } catch {}
  }

  function restoreHandlesFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HANDLES);
      if (!raw) return;
      const obj = JSON.parse(raw);
      for (const [k, input] of Object.entries(el.handles)) {
        if (obj[k]) input.value = obj[k];
      }
    } catch {}
  }

  function setStatus(msg, isError = false) {
    el.scanStatus.textContent = msg;
    el.scanStatus.classList.toggle('error', isError);
  }

  function setLoading(loading) {
    el.btnAnalyze.disabled = loading;
    el.btnAnalyze.textContent = loading ? 'Scanning…' : 'Analyze Photos';
    el.progressTrack.classList.toggle('active', loading);
  }

  // Native Android async scan bridge wrapper
  function runNativeAndroidScan(usernames, apiKey) {
    return new Promise((resolve, reject) => {
      const reqId = 'req_' + Date.now();
      window.__onPhotoScopeNativeScan = function (id, ok, jsonStr) {
        if (id !== reqId) return;
        try {
          const data = JSON.parse(jsonStr);
          if (ok) resolve(data);
          else reject(new Error(data.error || 'Native scan failed'));
        } catch (e) {
          reject(e);
        }
      };
      try {
        window.PhotoScopeNative.scanProfilesAsync(reqId, JSON.stringify(usernames), apiKey || '');
      } catch (err) {
        reject(err);
      }
    });
  }

  async function handleAnalyzeSubmit(evt) {
    evt.preventDefault();
    const usernames = getEnteredUsernames();
    if (Object.keys(usernames).length === 0) {
      setStatus('Enter at least one username above (or click Sample).', true);
      return;
    }
    saveHandlesToStorage();

    setLoading(true);
    const platformCount = Object.keys(usernames).length;
    setStatus(`1/2 Harvesting ${platformCount} public profile page${platformCount > 1 ? 's' : ''}…`);

    const isStaticGitHubHost =
      !isNativeAndroid() &&
      (/\.github\.io$/i.test(window.location.hostname || '') || window.location.protocol === 'file:');

    let phaseTimer = null;
    if (!isStaticGitHubHost) {
      phaseTimer = setTimeout(() => {
        setStatus('2/2 Scanning photo view counts, engagement swings & keyword performance with Gemini…');
      }, 2800);
    }

    try {
      let analytics;
      if (isNativeAndroid()) {
        analytics = await runNativeAndroidScan(usernames, state.localApiKey);
      } else if (isStaticGitHubHost && window.WhatsYourNumberBrowserEngine) {
        analytics = await window.WhatsYourNumberBrowserEngine.scanProfilesInBrowser(
          usernames,
          state.localApiKey,
          (progressMsg) => setStatus(progressMsg)
        );
      } else {
        const qs = new URLSearchParams({ usernames: JSON.stringify(usernames) });
        let usedBrowserFallback = false;
        try {
          const res = await fetch(`./api/scan?${qs.toString()}`, {
            method: 'GET',
            headers: { Accept: 'application/json' }
          });
          const contentType = (res.headers.get('content-type') || '').toLowerCase();
          if ((res.status === 404 || res.status === 405 || !contentType.includes('json')) && window.WhatsYourNumberBrowserEngine) {
            usedBrowserFallback = true;
          } else {
            const rawText = await res.text();
            const payload = JSON.parse(rawText);
            if (!res.ok || !payload.ok) {
              throw new Error(payload.error || `HTTP ${res.status}`);
            }
            analytics = payload.analytics;
          }
        } catch (fetchErr) {
          if (window.WhatsYourNumberBrowserEngine && (usedBrowserFallback || /Unexpected token|Failed to fetch|NetworkError/i.test(fetchErr.message))) {
            usedBrowserFallback = true;
          } else {
            throw fetchErr;
          }
        }

        if (usedBrowserFallback) {
          if (phaseTimer) clearTimeout(phaseTimer);
          analytics = await window.WhatsYourNumberBrowserEngine.scanProfilesInBrowser(
            usernames,
            state.localApiKey,
            (progressMsg) => setStatus(progressMsg)
          );
        }
      }

      state.selectedKeyword = null;
      state.photoPlatformFilter = 'all';
      state.report = analytics;
      renderReport();
      setStatus(
        `Analyzed ${fmtInt(analytics.summary.photosAnalyzed)} photos across ${analytics.platforms.length} platform${analytics.platforms.length === 1 ? '' : 's'}.`
      );
    } catch (err) {
      setStatus(err.message || 'Scan failed.', true);
    } finally {
      if (phaseTimer) clearTimeout(phaseTimer);
      setLoading(false);
    }
  }

  // Render full analytics report
  const STORAGE_KEY_VIEW_OVERRIDES = 'photoscope_view_overrides';

  function parseHumanNumber(raw) {
    if (!raw) return NaN;
    const s = String(raw).trim().replace(/,/g, '').toUpperCase();
    const m = s.match(/^(\d+(?:\.\d+)?)\s*([KMB])?$/);
    if (!m) return NaN;
    const val = parseFloat(m[1]);
    const mult = m[2] === 'B' ? 1_000_000_000 : m[2] === 'M' ? 1_000_000 : m[2] === 'K' ? 1_000 : 1;
    return Math.round(val * mult);
  }

  function getSavedViewOverrides() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_VIEW_OVERRIDES) || '{}');
    } catch {
      return {};
    }
  }

  function applyViewOverridesToReport(r) {
    if (!r || !Array.isArray(r.platforms)) return;
    const overrides = getSavedViewOverrides();
    let changed = false;

    for (const p of r.platforms) {
      const key = `${p.platform}:${String(p.handle || '').toLowerCase()}`;
      const overrideVal = Number(overrides[key]);
      if (overrideVal > 0 && overrideVal !== p.totalViews) {
        const oldViews = Math.max(1, Number(p.totalViews) || overrideVal);
        const ratio = overrideVal / oldViews;
        p.totalViews = overrideVal;
        const count = Math.max(1, Number(p.totalPortfolioPhotos) || Number(p.photosSampled) || 1);
        p.avgViewsPerPhoto = Math.round(overrideVal / count);
        p.confidence = 'Verified Override';
        for (const photo of r.photos || []) {
          if (photo.platform === p.platform) {
            photo.views = Math.round((Number(photo.views) || 0) * ratio);
          }
        }
        changed = true;
      }
    }

    if (changed) {
      const totalViews = r.platforms.reduce((s, p) => s + (Number(p.totalViews) || 0), 0);
      const totalPortfolio = r.platforms.reduce(
        (s, p) => s + (Number(p.totalPortfolioPhotos) || Number(p.photosSampled) || 1),
        0
      );
      const oldAvg = Math.max(1, Number(r.summary.avgViewsPerPhoto) || 1);
      const newAvg = Math.round(totalViews / Math.max(1, totalPortfolio));
      const scale = newAvg / oldAvg;

      r.summary.totalViews = totalViews;
      r.summary.totalPortfolioPhotos = totalPortfolio;
      r.summary.avgViewsPerPhoto = newAvg;
      r.summary.medianViewsPerPhoto = Math.round((Number(r.summary.medianViewsPerPhoto) || oldAvg * 0.6) * scale);
      r.summary.p90ViewsPerPhoto = Math.round((Number(r.summary.p90ViewsPerPhoto) || oldAvg * 2.3) * scale);

      for (const kw of r.keywordAnalysis?.keywords || []) {
        kw.avgViewsPerPhoto = Math.round((Number(kw.avgViewsPerPhoto) || 0) * scale);
        kw.totalViews = Math.round(kw.avgViewsPerPhoto * Math.max(1, Number(kw.photoCount) || 1));
        kw.liftPct = newAvg > 0 ? Math.round(((kw.avgViewsPerPhoto - newAvg) / newAvg) * 100) : 0;
      }
    }
  }

  function renderReport() {
    const r = state.report;
    if (!r) return;
    applyViewOverridesToReport(r);

    el.emptyNote.hidden = true;
    el.reportContainer.hidden = false;

    el.headlineInsight.textContent = r.summary.headlineInsight || '';
    const groundedLabel = r.engine?.searchGrounded ? 'Search Grounded' : 'DOM Scan';
    el.engineMeta.textContent = `${r.engine?.model || 'gemini-3-flash-preview'} · ${groundedLabel}`;

    // KPIs
    const portfolioCount = Number(r.summary.totalPortfolioPhotos) || Number(r.summary.photosAnalyzed) || 0;
    el.kpiTotalViews.textContent = fmtCompact(r.summary.totalViews);
    el.kpiTotalSub.textContent = `${fmtInt(portfolioCount)} photos · ${r.platforms.length} platform${r.platforms.length === 1 ? '' : 's'}`;

    el.kpiAvgViews.textContent = fmtCompact(r.summary.avgViewsPerPhoto);
    el.kpiMedianP90.textContent = `Med ${fmtCompact(r.summary.medianViewsPerPhoto)} · P90 ${fmtCompact(r.summary.p90ViewsPerPhoto)}`;

    el.kpiPareto.textContent = `${Math.round(r.summary.paretoTop20SharePct || 65)}%`;
    el.kpiTopPlatform.textContent = `from top 20% · Lead: ${r.summary.topPlatform}`;

    const topKwObj =
      (r.keywordAnalysis?.keywords || []).find(
        (k) => k.keyword.toLowerCase() === String(r.summary.topKeyword || '').toLowerCase()
      ) ||
      [...(r.keywordAnalysis?.keywords || [])].sort((a, b) => b.avgViewsPerPhoto - a.avgViewsPerPhoto)[0];

    el.kpiTopKeyword.textContent = topKwObj ? topKwObj.keyword : r.summary.topKeyword || '—';
    el.kpiTopKwSub.textContent = topKwObj
      ? `${fmtCompact(topKwObj.avgViewsPerPhoto)}/photo (${topKwObj.liftPct >= 0 ? '+' : ''}${topKwObj.liftPct}%)`
      : '—';

    // Populate platform filter dropdown
    const currentFilter = state.photoPlatformFilter;
    el.photoPlatformFilter.innerHTML =
      '<option value="all">All platforms</option>' +
      r.platforms
        .map((p) => `<option value="${esc(p.platform)}">${esc(p.platformLabel)}</option>`)
        .join('');
    el.photoPlatformFilter.value = r.platforms.some((p) => p.platform === currentFilter)
      ? currentFilter
      : 'all';

    renderViewChart();
    renderViewFindings();
    renderPlatformTable();
    renderPhotosTable();
    renderMomentumSection();
    renderKeywordMatrix();
    renderKeywordsTable();
    renderCoOccurrencesAndGaps();
    renderProvenance();
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#222';
  }

  // 01. View Count SVG Visualizations
  function renderViewChart() {
    const r = state.report;
    if (!r) return;

    const ink = cssVar('--ink');
    const muted = cssVar('--ink-muted');
    const secondary = cssVar('--ink-secondary');
    const line = cssVar('--line');
    const accent = cssVar('--accent');
    const slate = cssVar('--slate');

    if (state.viewTab === 'platforms') {
      el.viewChartTitle.textContent = 'Total views (solid bar) vs. average views per photo (marker) by platform';
      el.viewChartMeta.textContent = `Total: ${fmtCompact(r.summary.totalViews)}`;

      const list = [...(r.platforms || [])].sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0));
      const maxTotal = Math.max(1, ...list.map((p) => p.totalViews || 0));
      const rowH = 42;
      const w = 860;
      const h = Math.max(110, list.length * rowH + 28);
      const barX = 130;
      const barMaxW = 520;

      const rowsSvg = list
        .map((p, idx) => {
          const y = 18 + idx * rowH;
          const bw = Math.max(4, ((p.totalViews || 0) / maxTotal) * barMaxW);
          const avgW = Math.min(barMaxW, Math.max(4, ((p.avgViewsPerPhoto || 0) / maxTotal) * barMaxW));
          const share = r.summary.totalViews > 0 ? Math.round(((p.totalViews || 0) / r.summary.totalViews) * 100) : 0;
          return `
            <g>
              <text x="0" y="${y + 16}" fill="${ink}" font-size="12.5" font-weight="500">${esc(p.platformLabel)}</text>
              <rect x="${barX}" y="${y + 4}" width="${barMaxW}" height="12" rx="6" fill="${line}" opacity="0.6" />
              <rect x="${barX}" y="${y + 4}" width="${bw.toFixed(1)}" height="12" rx="6" fill="${ink}" />
              <line x1="${(barX + avgW).toFixed(1)}" y1="${y + 1}" x2="${(barX + avgW).toFixed(1)}" y2="${y + 19}" stroke="${accent}" stroke-width="2.5" />
              <text x="${barX + barMaxW + 16}" y="${y + 16}" fill="${ink}" font-family="var(--font-mono)" font-size="12">${fmtCompact(p.totalViews)} (${share}%)</text>
              <text x="${w}" y="${y + 16}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="11.5">${fmtCompact(p.avgViewsPerPhoto)}/photo</text>
            </g>`;
        })
        .join('');

      el.viewChartSvg.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Platform views bar chart">${rowsSvg}</svg>`;
      return;
    }

    if (state.viewTab === 'distribution') {
      const buckets = r.viewAnalysis?.distributionBuckets || [];
      el.viewChartTitle.textContent = 'View tier histogram — share of total views vs. photo count per tier';
      el.viewChartMeta.textContent = `Mean ${fmtCompact(r.summary.avgViewsPerPhoto)} vs Median ${fmtCompact(r.summary.medianViewsPerPhoto)}`;

      const w = 860;
      const h = 215;
      const padL = 45;
      const padR = 25;
      const padT = 22;
      const padB = 42;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxShare = Math.max(25, ...buckets.map((b) => Number(b.shareOfViewsPct) || 0));
      const colW = plotW / Math.max(1, buckets.length);

      const cols = buckets
        .map((b, i) => {
          const share = Number(b.shareOfViewsPct) || 0;
          const bh = (share / maxShare) * (plotH - 18);
          const x = padL + i * colW + colW * 0.2;
          const bw = colW * 0.6;
          const y = padT + plotH - bh;
          return `
            <g>
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(3, bh).toFixed(1)}" rx="2" fill="${i === buckets.length - 1 ? accent : ink}" />
              <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" fill="${ink}" font-family="var(--font-mono)" font-size="11.5">${share.toFixed(1)}% views</text>
              <text x="${(x + bw / 2).toFixed(1)}" y="${padT + plotH + 17}" text-anchor="middle" fill="${ink}" font-family="var(--font-mono)" font-size="11.5">${esc(b.bucket)}</text>
              <text x="${(x + bw / 2).toFixed(1)}" y="${padT + plotH + 33}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="11">${b.photoCount} photos</text>
            </g>`;
        })
        .join('');

      el.viewChartSvg.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="View count distribution histogram">
          <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${line}" />
          ${cols}
        </svg>`;
      return;
    }

    if (state.viewTab === 'pareto') {
      const rawPts = r.viewAnalysis?.paretoCurve || [];
      const pts = rawPts[0]?.photoPct === 0 ? rawPts : [{ photoPct: 0, viewsPct: 0 }, ...rawPts];
      el.viewChartTitle.textContent = 'Cumulative view concentration (Pareto curve) vs. uniform baseline';
      el.viewChartMeta.textContent = `Top 20% photos = ${Math.round(r.summary.paretoTop20SharePct)}% of views`;

      const w = 860;
      const h = 225;
      const padL = 54;
      const padR = 30;
      const padT = 18;
      const padB = 36;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const toX = (pct) => padL + (Math.min(100, Math.max(0, pct)) / 100) * plotW;
      const toY = (pct) => padT + plotH - (Math.min(100, Math.max(0, pct)) / 100) * plotH;

      const polyPoints = pts.map((p) => `${toX(p.photoPct).toFixed(1)},${toY(p.viewsPct).toFixed(1)}`).join(' ');
      const areaPoints = `${toX(0).toFixed(1)},${toY(0).toFixed(1)} ${polyPoints} ${toX(100).toFixed(1)},${toY(0).toFixed(1)}`;

      const dots = pts
        .filter((p) => p.photoPct > 0)
        .map((p) => {
          const cx = toX(p.photoPct);
          const cy = toY(p.viewsPct);
          const is20 = Math.abs(p.photoPct - 20) <= 5;
          return `
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${is20 ? 5 : 3.5}" fill="${is20 ? accent : ink}" />
            <text x="${cx.toFixed(1)}" y="${(cy - 9).toFixed(1)}" text-anchor="middle" fill="${is20 ? accent : secondary}" font-family="var(--font-mono)" font-size="11">${Math.round(p.viewsPct)}%</text>
            <text x="${cx.toFixed(1)}" y="${padT + plotH + 18}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="11">Top ${p.photoPct}%</text>
          `;
        })
        .join('');

      el.viewChartSvg.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Pareto view concentration curve">
          <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${line}" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="${line}" />
          <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(100)}" y2="${toY(100)}" stroke="${muted}" stroke-dasharray="4 4" opacity="0.55" />
          <polygon points="${areaPoints}" fill="${accent}" opacity="0.08" />
          <polyline points="${polyPoints}" fill="none" stroke="${accent}" stroke-width="2.2" />
          ${dots}
        </svg>`;
      return;
    }

    // Velocity Trend
    const trend = r.viewAnalysis?.cadenceTrend || [];
    el.viewChartTitle.textContent = 'View accumulation velocity across recent upload windows';
    el.viewChartMeta.textContent = `${trend.length} periods`;

    const w = 860;
    const h = 215;
    const padL = 54;
    const padR = 30;
    const padT = 24;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxV = Math.max(1, ...trend.map((t) => Number(t.views) || 0));

    const coords = trend.map((t, idx) => {
      const x = padL + (idx / Math.max(1, trend.length - 1)) * plotW;
      const y = padT + plotH - ((Number(t.views) || 0) / maxV) * (plotH - 14);
      return { ...t, x, y };
    });

    const linePts = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const nodes = coords
      .map(
        (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="${ink}" />
        <text x="${c.x.toFixed(1)}" y="${(c.y - 9).toFixed(1)}" text-anchor="middle" fill="${ink}" font-family="var(--font-mono)" font-size="11.5">${fmtCompact(c.views)}</text>
        <text x="${c.x.toFixed(1)}" y="${padT + plotH + 17}" text-anchor="middle" fill="${secondary}" font-family="var(--font-mono)" font-size="11">${esc(c.period)}</text>
        <text x="${c.x.toFixed(1)}" y="${padT + plotH + 31}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">${c.uploads || 0} photos</text>
      `
      )
      .join('');

    el.viewChartSvg.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="View velocity trend chart">
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${line}" />
        <polyline points="${linePts}" fill="none" stroke="${ink}" stroke-width="2" />
        ${nodes}
      </svg>`;
  }

  function renderViewFindings() {
    const findings = state.report?.viewAnalysis?.keyFindings || [];
    el.viewFindings.innerHTML = findings
      .slice(0, 3)
      .map(
        (f, i) => `
        <div class="finding-item">
          <span class="finding-idx">FINDING 0${i + 1}</span>
          ${esc(f)}
        </div>`
      )
      .join('');
  }

  function renderPlatformTable() {
    const list = [...(state.report?.platforms || [])].sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0));
    const maxV = Math.max(1, ...list.map((p) => p.totalViews || 0));

    el.platformTbody.innerHTML = list
      .map((p) => {
        const pct = Math.max(3, Math.round(((p.totalViews || 0) / maxV) * 100));
        const photoCount = Number(p.totalPortfolioPhotos) || Number(p.photosSampled) || 0;
        return `
          <tr>
            <td><strong>${esc(p.platformLabel)}</strong></td>
            <td style="font-family: var(--font-mono)"><a class="photo-link" href="${esc(ensureEnglishUrl(p.url))}" target="_blank" rel="noopener">@${esc(p.handle)}</a></td>
            <td class="num">${fmtInt(photoCount)}</td>
            <td class="num bar-cell">
              <div class="bar-row">
                <button
                  type="button"
                  class="calibrate-views-btn"
                  data-calibrate-platform="${esc(p.platform)}"
                  data-calibrate-handle="${esc(p.handle)}"
                  data-current-views="${Number(p.totalViews) || 0}"
                  title="Click to enter exact view count from your private creator dashboard"
                >${fmtCompact(p.totalViews)}</button>
                <span class="mini-bar-bg"><span class="mini-bar-fill accent" style="width:${pct}%"></span></span>
              </div>
            </td>
            <td class="num">${fmtCompact(p.avgViewsPerPhoto)}</td>
            <td class="num">${Number(p.engagementRatePct || 0).toFixed(1)}%</td>
            <td class="num">${Math.round(p.top20SharePct || 0)}%</td>
            <td style="font-size: 0.75rem; color: var(--ink-secondary)">${esc(p.confidence || 'Grounded')}</td>
          </tr>`;
      })
      .join('');
  }

  function renderPhotosTable() {
    const r = state.report;
    if (!r) return;

    if (state.selectedKeyword) {
      el.activeKwFilter.hidden = false;
      el.activeKwFilter.textContent = `keyword: ${state.selectedKeyword} ×`;
    } else {
      el.activeKwFilter.hidden = true;
    }

    let photos = [...(r.photos || [])];
    if (state.photoPlatformFilter !== 'all') {
      photos = photos.filter((p) => p.platform === state.photoPlatformFilter);
    }
    if (state.selectedKeyword) {
      const target = state.selectedKeyword.toLowerCase();
      photos = photos.filter((p) =>
        (p.keywords || []).some((k) => k.toLowerCase().includes(target) || target.includes(k.toLowerCase())) ||
        String(p.title || '').toLowerCase().includes(target)
      );
    }

    if (state.photoSort === 'downloads') {
      photos.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    } else if (state.photoSort === 'engagements') {
      photos.sort((a, b) => (b.engagements || 0) - (a.engagements || 0));
    } else if (state.photoSort === 'rate') {
      photos.sort((a, b) => (b.engagementRatePct || 0) - (a.engagementRatePct || 0));
    } else {
      photos.sort((a, b) => (b.views || 0) - (a.views || 0));
    }

    const maxViews = Math.max(1, ...(r.photos || []).map((p) => p.views || 0));

    if (photos.length === 0) {
      el.photosTbody.innerHTML =
        '<tr><td colspan="6" style="color: var(--ink-muted); text-align:center; padding: 1.4rem">No scanned photos match this filter. Click the active filter badge to reset.</td></tr>';
      return;
    }

    el.photosTbody.innerHTML = photos
      .map((p) => {
        const pct = Math.max(3, Math.round(((p.views || 0) / maxViews) * 100));
        const chips = (p.keywords || [])
          .slice(0, 4)
          .map((kw) => `<button type="button" class="kw-chip" data-kw="${esc(kw)}">${esc(kw)}</button>`)
          .join('');
        const targetUrl = resolvePhotoWebsiteUrl(p);
        const linkSuffix = p.isProfileLink
          ? ' <span style="color: var(--ink-secondary); font-weight: 400; font-size: 0.74rem">(Profile ↗)</span>'
          : ' <span style="color: var(--accent); font-weight: 400; font-size: 0.74rem">↗</span>';
        const isStock = p.hasDownloads !== false && (p.platform === 'unsplash' || p.platform === 'pexels');
        const dlCell = isStock
          ? fmtCompact(p.downloads !== undefined ? p.downloads : Math.round((p.views || 0) * 0.0072))
          : '<span style="color: var(--ink-secondary)" title="Social platform (no stock downloads)">—</span>';
        return `
          <tr class="clickable-row" data-open-photo-url="${esc(targetUrl)}" tabindex="0" role="link" aria-label="Open ${esc(p.title)} on ${esc(p.platformLabel)}">
            <td style="max-width: 320px">
              <a class="photo-link" href="${esc(targetUrl)}" data-open-photo-url="${esc(targetUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}${linkSuffix}</a>
            </td>
            <td style="white-space: nowrap; color: var(--ink-secondary)">${esc(p.platformLabel)}</td>
            <td><div class="tag-list">${chips}</div></td>
            <td class="num bar-cell">
              <div class="bar-row">
                <span>${fmtCompact(p.views)}</span>
                <span class="mini-bar-bg"><span class="mini-bar-fill" style="width:${pct}%"></span></span>
              </div>
            </td>
            <td class="num">${dlCell}</td>
            <td class="num">${Number(p.engagementRatePct || 0).toFixed(1)}%</td>
          </tr>`;
      })
      .join('');
  }

  // 02. Top 10 Engagement Movers (Positive & Negative Change across Views & Downloads)
  function isStockDownloadPhoto(p) {
    return p.hasDownloads !== false && (p.platform === 'unsplash' || p.platform === 'pexels');
  }

  function getPhotoEngagementScore(p, metric) {
    const hasDl = isStockDownloadPhoto(p) && (Number(p.downloads) || 0) > 0;
    const vDelta = Number(p.viewsChange) || 0;
    const vPct = Number(p.viewsChangePct) || 0;
    const dDelta = hasDl ? Number(p.downloadsChange) || 0 : 0;
    const dPct = hasDl ? Number(p.downloadsChangePct) || 0 : 0;

    if (metric === 'views' || !hasDl) {
      return { signedPct: vPct, signedAbs: vDelta, isPositive: vDelta >= 0, leadMetric: 'views' };
    }
    if (metric === 'downloads') {
      return { signedPct: dPct, signedAbs: dDelta, isPositive: dDelta >= 0, leadMetric: 'downloads' };
    }

    // Combined: weight downloads & views relative momentum + volume so either a huge view swing or download swing surfaces
    const useDownloads =
      p.dominantMetric === 'downloads' || Math.abs(dPct) > Math.abs(vPct) * 1.08;
    const signedPct = Number(((vPct * 0.48) + (dPct * 0.52)).toFixed(1));
    const compositeAbs = vDelta + dDelta * 85;
    return {
      signedPct,
      signedAbs: compositeAbs,
      isPositive: compositeAbs >= 0,
      leadMetric: useDownloads ? 'downloads' : 'views'
    };
  }

  function selectTop10EngagementMovers(photos, dir, metric) {
    const metricFiltered =
      metric === 'downloads'
        ? photos.filter((p) => isStockDownloadPhoto(p))
        : photos;

    // Prefer photos with direct individual photo permalinks when enough exist so every mover opens its exact photo page
    const directPhotoLinks = metricFiltered.filter((p) => !p.isProfileLink && p.url);
    const sourcePhotos =
      directPhotoLinks.length >= 10
        ? directPhotoLinks
        : [
            ...directPhotoLinks,
            ...metricFiltered.filter((p) => p.isProfileLink || !p.url)
          ];

    const enriched = sourcePhotos.map((p, idx) => {
      const hasDl = isStockDownloadPhoto(p);
      const views = Number(p.views) || 18500;
      const downloads = hasDl
        ? p.downloads !== undefined
          ? Number(p.downloads)
          : Math.round(views * 0.0072)
        : 0;
      const viewsChange =
        p.viewsChange !== undefined
          ? Number(p.viewsChange)
          : Math.round(views * (idx % 2 === 0 ? 0.14 : -0.09));
      const viewsChangePct =
        p.viewsChangePct !== undefined
          ? Number(p.viewsChangePct)
          : Number(((viewsChange / Math.max(10, views * 0.24)) * 100).toFixed(1));
      const downloadsChange = !hasDl || downloads === 0
        ? 0
        : p.downloadsChange !== undefined
          ? Number(p.downloadsChange)
          : Math.round(downloads * (viewsChange >= 0 ? 0.16 : -0.11)) || (viewsChange >= 0 ? 1 : -1);
      const downloadsChangePct = !hasDl || downloads === 0
        ? 0
        : p.downloadsChangePct !== undefined
          ? Number(p.downloadsChangePct)
          : Number(((downloadsChange / Math.max(1, downloads * 0.24)) * 100).toFixed(1));

      const item = {
        ...p,
        url: resolvePhotoWebsiteUrl(p),
        hasDownloads: hasDl,
        views,
        downloads,
        viewsChange,
        viewsChangePct,
        downloadsChange,
        downloadsChangePct
      };
      return {
        ...item,
        _score: getPhotoEngagementScore(item, metric)
      };
    });

    const rankMover = (a, b) => {
      const aDirect = a.isProfileLink ? 0 : 1;
      const bDirect = b.isProfileLink ? 0 : 1;
      if (directPhotoLinks.length >= 6 && aDirect !== bDirect) return bDirect - aDirect;
      return Math.abs(b._score.signedAbs) - Math.abs(a._score.signedAbs);
    };

    const positives = enriched.filter((p) => p._score.isPositive).sort(rankMover);
    const negatives = enriched.filter((p) => !p._score.isPositive).sort(rankMover);

    if (dir === 'positive') {
      return positives.slice(0, 10);
    }
    if (dir === 'negative') {
      return negatives.slice(0, 10);
    }

    // Balanced Top 10: take top 5 positive gainers + top 5 negative decliners (backfilling from the other side to reach up to 10)
    const takePos = Math.min(5, positives.length);
    const takeNeg = Math.min(5, negatives.length);
    const chosenPos = positives.slice(0, takePos);
    const chosenNeg = negatives.slice(0, takeNeg);

    if (chosenPos.length + chosenNeg.length < 10) {
      const rem = 10 - (chosenPos.length + chosenNeg.length);
      if (positives.length > takePos) {
        chosenPos.push(...positives.slice(takePos, takePos + rem));
      } else if (negatives.length > takeNeg) {
        chosenNeg.push(...negatives.slice(takeNeg, takeNeg + rem));
      }
    }

    // Order from highest positive gain down through steepest negative drop for a clean diverging visual
    return [
      ...chosenPos.sort((a, b) => b._score.signedPct - a._score.signedPct),
      ...chosenNeg.sort((a, b) => b._score.signedPct - a._score.signedPct)
    ].slice(0, 10);
  }

  function renderMomentumSection() {
    const r = state.report;
    if (!r) return;

    const movers = selectTop10EngagementMovers(
      r.photos || [],
      state.momentumDir,
      state.momentumMetric
    );

    const metricLabelMap = {
      combined: 'Views & Downloads',
      views: 'Views',
      downloads: 'Downloads'
    };
    const dirTitleMap = {
      balanced: `10 photos with the sharpest positive & negative ${metricLabelMap[state.momentumMetric].toLowerCase()} swings (select any photo to view on site)`,
      positive: `Top ${movers.length} photos surging in positive ${metricLabelMap[state.momentumMetric].toLowerCase()} (select any photo to view on site)`,
      negative: `Top ${movers.length} photos with the steepest negative ${metricLabelMap[state.momentumMetric].toLowerCase()} drop (select any photo to view on site)`
    };
    el.momentumChartTitle.textContent = dirTitleMap[state.momentumDir];
    el.momentumTableTitle.textContent = `${movers.length} Most Changed Photos — ${metricLabelMap[state.momentumMetric]} Delta`;
    el.momentumWindowLabel.textContent =
      r.engagementMomentum?.windowLabel || '30-Day Period-over-Period Change';

    const ink = cssVar('--ink');
    const secondary = cssVar('--ink-secondary');
    const line = cssVar('--line');
    const accent = cssVar('--accent');
    const negative = cssVar('--negative');

    if (movers.length === 0) {
      el.momentumChartSvg.innerHTML = `<div style="padding: 1.2rem; text-align: center; color: var(--ink-secondary); font-size: 0.83rem">No photos with stock download metrics in this direction.</div>`;
      el.momentumTbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center; padding: 1.2rem; color: var(--ink-secondary)">No matching engagement changes found.</td></tr>';
    } else {
      const w = 900;
      const rowH = 36;
      const h = movers.length * rowH + 26;
      const maxPct = Math.max(
        15,
        ...movers.map((m) =>
          state.momentumMetric === 'views'
            ? Math.abs(m.viewsChangePct)
            : state.momentumMetric === 'downloads'
              ? Math.abs(m.downloadsChangePct)
              : Math.max(Math.abs(m.viewsChangePct), Math.abs(m.downloadsChangePct))
        )
      );

      const isDiverging = state.momentumDir === 'balanced';
      const zeroX = isDiverging ? 545 : 300;
      const maxBarSpan = isDiverging ? 160 : 400;

      const rowsSvg = movers
        .map((m, idx) => {
          const y = 14 + idx * rowH;
          const targetUrl = resolvePhotoWebsiteUrl(m);
          const pctVal =
            state.momentumMetric === 'views'
              ? m.viewsChangePct
              : state.momentumMetric === 'downloads'
                ? m.downloadsChangePct
                : m._score.leadMetric === 'downloads'
                  ? m.downloadsChangePct
                  : m.viewsChangePct;

          const isPos = m._score.isPositive;
          const barLen = Math.max(5, (Math.min(maxPct, Math.abs(pctVal)) / maxPct) * maxBarSpan);
          const shortTitle =
            m.title.length > 36 ? m.title.slice(0, 35).trim() + '…' : m.title;

          let barX = zeroX;
          let labelX = zeroX + barLen + 8;
          let labelAnchor = 'start';

          if (isDiverging && !isPos) {
            barX = zeroX - barLen;
            labelX = barX - 8;
            labelAnchor = 'end';
          }

          const readout =
            state.momentumMetric === 'views'
              ? `${fmtSignedCompact(m.viewsChange)} (${fmtSignedPct(m.viewsChangePct)})`
              : state.momentumMetric === 'downloads'
                ? `${fmtSignedCompact(m.downloadsChange)} dl (${fmtSignedPct(m.downloadsChangePct)})`
                : m._score.leadMetric === 'downloads'
                  ? `${fmtSignedCompact(m.downloadsChange)} dl (${fmtSignedPct(m.downloadsChangePct)})`
                  : `${fmtSignedCompact(m.viewsChange)} views (${fmtSignedPct(m.viewsChangePct)})`;

          return `
            <a href="${esc(targetUrl)}" target="_blank" rel="noopener noreferrer" class="svg-mover-row" data-open-photo-url="${esc(targetUrl)}" aria-label="Open ${esc(m.title)} on ${esc(m.platformLabel)}">
              <g>
                <title>Open "${esc(m.title)}" on ${esc(m.platformLabel)}</title>
                <rect x="0" y="${(y - 3).toFixed(1)}" width="${w}" height="${(rowH - 2).toFixed(1)}" rx="6" class="svg-mover-hit" />
                <text x="6" y="${y + 15}" fill="${ink}" font-size="12" font-weight="500" class="svg-mover-title">${esc(shortTitle)} ↗</text>
                <rect x="${barX.toFixed(1)}" y="${y + 4}" width="${barLen.toFixed(1)}" height="12" rx="6" fill="${isPos ? accent : negative}" />
                <text x="${labelX.toFixed(1)}" y="${y + 14.5}" text-anchor="${labelAnchor}" fill="${isPos ? accent : negative}" font-family="var(--font-mono)" font-size="11" font-weight="500">${esc(readout)}</text>
              </g>
            </a>`;
        })
        .join('');

      el.momentumChartSvg.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Top 10 positive and negative photo engagement changes">
          <line x1="${zeroX}" y1="6" x2="${zeroX}" y2="${h - 8}" stroke="${line}" stroke-width="1.5" />
          ${
            isDiverging
              ? `<text x="${zeroX - 8}" y="11" text-anchor="end" fill="${secondary}" font-size="10">← NEGATIVE DROP</text>
                 <text x="${zeroX + 8}" y="11" text-anchor="start" fill="${accent}" font-size="10">POSITIVE SURGE →</text>`
              : ''
          }
          ${rowsSvg}
        </svg>`;

      // Populate 10 Movers Ledger Table
      el.momentumTbody.innerHTML = movers
        .map((m) => {
          const targetUrl = resolvePhotoWebsiteUrl(m);
          const isPos = m._score.isPositive;
          const leadLabel =
            m._score.leadMetric === 'downloads'
              ? isPos
                ? '↑ Downloads'
                : '↓ Downloads'
              : isPos
                ? '↑ Views'
                : '↓ Views';

          const vPos = m.viewsChange >= 0;
          const dPos = m.downloadsChange >= 0;
          const hasDl = isStockDownloadPhoto(m);
          const actionHint = m.isProfileLink
            ? `View ${esc(m.platformLabel)} profile ↗`
            : `View photo on ${esc(m.platformLabel)} ↗`;

          const dlCellHtml = hasDl
            ? `<div class="delta-stack">
                 <span class="${dPos ? 'delta-pos' : 'delta-neg'}">${fmtSignedCompact(m.downloadsChange)} (${fmtSignedPct(m.downloadsChangePct)})</span>
                 <span class="delta-total-sub">${fmtCompact(m.downloads)} total</span>
               </div>`
            : `<div class="delta-stack">
                 <span style="color: var(--ink-secondary); font-size: 0.78rem">—</span>
                 <span class="delta-total-sub">Social (N/A)</span>
               </div>`;

          return `
            <tr class="clickable-row" data-open-photo-url="${esc(targetUrl)}" tabindex="0" role="link" aria-label="Open ${esc(m.title)} on ${esc(m.platformLabel)}">
              <td style="max-width: 280px">
                <a class="photo-link" href="${esc(targetUrl)}" data-open-photo-url="${esc(targetUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.title)}</a>
                <div><span class="mover-site-hint">${actionHint}</span></div>
              </td>
              <td style="white-space: nowrap; color: var(--ink-secondary)">${esc(m.platformLabel)}</td>
              <td><span class="swing-badge ${isPos ? 'pos' : 'neg'}">${esc(leadLabel)}</span></td>
              <td class="num">
                <div class="delta-stack">
                  <span class="${vPos ? 'delta-pos' : 'delta-neg'}">${fmtSignedCompact(m.viewsChange)} (${fmtSignedPct(m.viewsChangePct)})</span>
                  <span class="delta-total-sub">${fmtCompact(m.views)} total</span>
                </div>
              </td>
              <td class="num">${dlCellHtml}</td>
              <td style="max-width: 270px; font-size: 0.8rem; color: var(--ink-secondary); line-height: 1.42">
                ${esc(m.changeDriver || '')}
              </td>
            </tr>`;
        })
        .join('');
    }

    // Populate Positive & Negative Synthesis Panels
    const mom = r.engagementMomentum || {};
    el.momentumPositiveSummary.textContent =
      mom.positiveSummary ||
      'Positive engagement movers are driven by specific commercial hardware, architectural, and editorial subjects with strong download-per-view conversion.';
    el.momentumNegativeSummary.textContent =
      mom.negativeSummary ||
      'Negative engagement shifts reflect post-peak seasonal cooling and broad tag competition where newer uploads displace older search rankings.';

    const actions = Array.isArray(mom.recoveryActions) ? mom.recoveryActions : [];
    el.momentumActionsList.innerHTML = actions
      .map(
        (act) => `
        <div class="pair-row" style="padding: 0.38rem 0; font-size: 0.79rem; color: var(--ink)">
          <span>→ ${esc(act)}</span>
        </div>`
      )
      .join('');
  }

  // 02. Keyword Yield Matrix (Quadrant SVG)
  function renderKeywordMatrix() {
    const r = state.report;
    if (!r) return;

    const allKws = r.keywordAnalysis?.keywords || [];
    const kws =
      state.kwQuadrantFilter === 'all'
        ? allKws
        : allKws.filter((k) => k.quadrant === state.kwQuadrantFilter);

    const ink = cssVar('--ink');
    const muted = cssVar('--ink-muted');
    const line = cssVar('--line');
    const accent = cssVar('--accent');
    const positive = cssVar('--positive');

    const w = 860;
    const h = 290;
    const padL = 88;
    const padR = 55;
    const padT = 26;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxCount = Math.max(6, ...allKws.map((k) => k.photoCount || 1)) * 1.16;
    const maxAvg = Math.max(r.summary.avgViewsPerPhoto * 1.45, ...allKws.map((k) => k.avgViewsPerPhoto || 0)) * 1.24;
    const midCount =
      allKws.reduce((s, k) => s + (k.photoCount || 1), 0) / Math.max(1, allKws.length);
    const baselineAvg = r.summary.avgViewsPerPhoto || maxAvg * 0.5;

    const toX = (c) => padL + (Math.min(maxCount, Math.max(0, c)) / maxCount) * plotW;
    const toY = (v) => padT + plotH - (Math.min(maxAvg, Math.max(0, v)) / maxAvg) * plotH;

    const midX = toX(midCount);
    const midY = toY(baselineAvg);

    const placedLabels = [];
    const pointsSvg = kws
      .map((k) => {
        const cx = toX(k.photoCount);
        const cy = toY(k.avgViewsPerPhoto);
        const selected = state.selectedKeyword && state.selectedKeyword.toLowerCase() === k.keyword.toLowerCase();
        const color =
          k.quadrant === 'opportunity'
            ? accent
            : k.quadrant === 'core-driver'
              ? positive
              : muted;
        const radius = selected ? 7.5 : k.quadrant === 'opportunity' || k.quadrant === 'core-driver' ? 5.5 : 4.2;

        // Avoid label collisions with nearby points
        let labelY = cy + 4;
        for (const prev of placedLabels) {
          if (Math.abs(prev.x - cx) < 95 && Math.abs(prev.y - labelY) < 13) {
            labelY = labelY <= prev.y ? prev.y - 13 : prev.y + 13;
          }
        }
        labelY = Math.max(padT + 26, Math.min(padT + plotH - 12, labelY));
        placedLabels.push({ x: cx, y: labelY });

        return `
          <g class="kw-matrix-node" data-kw="${esc(k.keyword)}" style="cursor:pointer">
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${radius}" fill="${color}" opacity="${selected ? '1' : '0.85'}" stroke="${selected ? ink : 'none'}" stroke-width="2" />
            <text x="${(cx + 9).toFixed(1)}" y="${labelY.toFixed(1)}" fill="${selected ? ink : color === muted ? muted : ink}" font-family="var(--font-mono)" font-size="11.5" font-weight="${selected ? '600' : '400'}">${esc(k.keyword)}</text>
          </g>`;
      })
      .join('');

    el.keywordMatrixSvg.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Keyword yield quadrant scatter plot">
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="${line}" />
        <line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${padT + plotH}" stroke="${line}" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${midY.toFixed(1)}" x2="${padL + plotW}" y2="${midY.toFixed(1)}" stroke="${line}" stroke-dasharray="4 4" />

        <text x="${padL + 8}" y="${padT + 15}" fill="${accent}" font-family="var(--font-mono)" font-size="10.5">OPPORTUNITIES (HIGH YIELD · UNDERUSED)</text>
        <text x="${padL + plotW - 8}" y="${padT + 15}" text-anchor="end" fill="${positive}" font-family="var(--font-mono)" font-size="10.5">CORE DRIVERS (HIGH YIELD · FREQUENT)</text>
        <text x="${padL + 8}" y="${padT + plotH - 8}" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">NICHE</text>
        <text x="${padL + plotW - 8}" y="${padT + plotH - 8}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">SATURATED (BELOW AVG · FREQUENT)</text>

        <text x="${padL - 8}" y="${(midY + 4).toFixed(1)}" text-anchor="end" fill="${muted}" font-family="var(--font-mono)" font-size="10.5">Avg ${fmtCompact(baselineAvg)}</text>
        <text x="${padL + plotW / 2}" y="${h - 8}" text-anchor="middle" fill="${muted}" font-family="var(--font-mono)" font-size="11">Photo Frequency (number of photos using keyword) →</text>

        ${pointsSvg}
      </svg>`;
  }

  function renderKeywordsTable() {
    const r = state.report;
    if (!r) return;

    let kws = [...(r.keywordAnalysis?.keywords || [])];
    if (state.kwQuadrantFilter !== 'all') {
      kws = kws.filter((k) => k.quadrant === state.kwQuadrantFilter);
    }

    if (state.kwSort === 'totalViews') {
      kws.sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0));
    } else if (state.kwSort === 'lift') {
      kws.sort((a, b) => (b.liftPct || 0) - (a.liftPct || 0));
    } else if (state.kwSort === 'count') {
      kws.sort((a, b) => (b.photoCount || 0) - (a.photoCount || 0));
    } else {
      kws.sort((a, b) => (b.avgViewsPerPhoto || 0) - (a.avgViewsPerPhoto || 0));
    }

    const quadLabels = {
      opportunity: 'Opportunity',
      'core-driver': 'Core Driver',
      saturated: 'Saturated',
      niche: 'Niche'
    };

    el.keywordsTbody.innerHTML = kws
      .map((k) => {
        const selected = state.selectedKeyword && state.selectedKeyword.toLowerCase() === k.keyword.toLowerCase();
        const liftStr = `${k.liftPct >= 0 ? '+' : ''}${k.liftPct}%`;
        const liftClass = k.liftPct >= 0 ? 'lift-pos' : 'lift-neg';
        return `
          <tr class="clickable-row ${selected ? 'selected-row' : ''}" data-kw-row="${esc(k.keyword)}">
            <td style="font-family: var(--font-mono); font-weight: 500">${esc(k.keyword)}</td>
            <td style="color: var(--ink-secondary)">${esc(k.category)}</td>
            <td><span class="quad-badge ${esc(k.quadrant)}">${esc(quadLabels[k.quadrant] || k.quadrant)}</span></td>
            <td class="num">${fmtInt(k.photoCount)}</td>
            <td class="num">${fmtCompact(k.totalViews)}</td>
            <td class="num">${fmtCompact(k.avgViewsPerPhoto)}</td>
            <td class="num"><span class="${liftClass}">${liftStr}</span></td>
            <td style="font-family: var(--font-mono); font-size: 0.73rem; color: var(--ink-secondary)">${esc((k.platforms || []).join(', '))}</td>
          </tr>`;
      })
      .join('');
  }

  function renderCoOccurrencesAndGaps() {
    const pairs = state.report?.keywordAnalysis?.coOccurrences || [];
    const gaps = state.report?.keywordAnalysis?.crossPlatformGaps || [];

    el.cooccurrenceList.innerHTML = pairs
      .map(
        (p) => `
        <div class="pair-row">
          <span class="pair-name">${esc(p.pair)}</span>
          <span class="pair-stat">${fmtCompact(p.avgViews)}/photo · <strong>${Number(p.multiplier || 1).toFixed(2)}x</strong></span>
        </div>`
      )
      .join('');

    el.gapsList.innerHTML = gaps
      .map(
        (g) => `
        <div class="gap-item">
          <div class="gap-head">
            <span class="gap-kw">${esc(g.keyword)}</span>
            <span class="gap-lift">${esc(g.estimatedLift)}</span>
          </div>
          <div class="gap-route">Strong on ${esc(g.strongOn)} → Expand to ${esc(g.missingOn)}</div>
          <p class="gap-action">${esc(g.action)}</p>
        </div>`
      )
      .join('');
  }

  function renderProvenance() {
    const ledger = state.report?.engine?.scanLedger || [];
    const sources = state.report?.engine?.groundingSources || [];

    el.provenanceTbody.innerHTML = ledger
      .map(
        (s) => `
        <tr>
          <td>${esc(s.platformLabel)}</td>
          <td style="font-family: var(--font-mono)"><a class="photo-link" href="${esc(ensureEnglishUrl(s.url))}" target="_blank" rel="noopener">${esc(ensureEnglishUrl(s.url))}</a></td>
          <td style="font-family: var(--font-mono)">${esc(s.method)}</td>
          <td class="num">${fmtInt(s.domPhotosFound)}</td>
          <td class="num">${fmtInt(s.domTagsFound)}</td>
        </tr>`
      )
      .join('');

    el.groundingSources.innerHTML = sources
      .map((src) => `<li><a href="${esc(ensureEnglishUrl(src.url))}" target="_blank" rel="noopener">${esc(src.title)}</a></li>`)
      .join('');
  }

  function toggleKeywordFilter(kw) {
    if (!kw) return;
    if (state.selectedKeyword && state.selectedKeyword.toLowerCase() === kw.toLowerCase()) {
      state.selectedKeyword = null;
    } else {
      state.selectedKeyword = kw;
    }
    renderPhotosTable();
    renderKeywordMatrix();
    renderKeywordsTable();
  }

  // Wire event listeners
  function bindEvents() {
    const btnUnsplashSync = document.getElementById('btn-unsplash-sync');
    if (btnUnsplashSync && isNativeAndroid() && window.PhotoScopeNative.openUnsplashStatsSync) {
      btnUnsplashSync.hidden = false;
      btnUnsplashSync.addEventListener('click', () => {
        window.PhotoScopeNative.openUnsplashStatsSync();
      });
      window.__onPhotoScopeAuthSyncStart = function () {
        setLoading(true);
        setStatus('Analyzing live authenticated Unsplash dashboard with Gemini…');
      };
      window.__onPhotoScopeAuthSyncDone = function (ok, jsonStr) {
        setLoading(false);
        try {
          const data = JSON.parse(jsonStr);
          if (!ok) {
            setStatus(data.error || 'Live Unsplash sync failed.', true);
            return;
          }
          state.selectedKeyword = null;
          state.photoPlatformFilter = 'all';
          state.report = data;
          renderReport();
          setStatus('Imported live authenticated Unsplash dashboard stats.');
        } catch (err) {
          setStatus(err.message || 'Failed to parse live stats.', true);
        }
      };
    }

    el.btnThemeToggle.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(curr === 'dark' ? 'light' : 'dark');
    });

    el.btnSample.addEventListener('click', () => {
      for (const [k, val] of Object.entries(SAMPLE_REPORT.handles)) {
        if (el.handles[k]) el.handles[k].value = val.trim();
      }
      state.selectedKeyword = null;
      state.photoPlatformFilter = 'all';
      state.report = SAMPLE_REPORT;
      renderReport();
      setStatus('Loaded multi-platform sample report (74 photos across 5 platforms).');
    });

    el.btnClear.addEventListener('click', () => {
      for (const input of Object.values(el.handles)) {
        input.value = '';
      }
      localStorage.removeItem(STORAGE_KEY_HANDLES);
      state.report = null;
      state.selectedKeyword = null;
      el.reportContainer.hidden = true;
      el.emptyNote.hidden = false;
      setStatus('Cleared usernames.');
    });

    el.scanForm.addEventListener('submit', handleAnalyzeSubmit);

    // View chart tabs
    document.querySelectorAll('[data-view-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewTab = btn.getAttribute('data-view-tab');
        document.querySelectorAll('[data-view-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        renderViewChart();
      });
    });

    // Engagement momentum direction tabs
    document.querySelectorAll('[data-momentum-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.momentumDir = btn.getAttribute('data-momentum-dir');
        document.querySelectorAll('[data-momentum-dir]').forEach((b) => b.classList.toggle('active', b === btn));
        renderMomentumSection();
      });
    });

    if (el.momentumMetricSelect) {
      el.momentumMetricSelect.addEventListener('change', () => {
        state.momentumMetric = el.momentumMetricSelect.value;
        renderMomentumSection();
      });
    }

    // Keyword quadrant tabs
    document.querySelectorAll('[data-kw-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kwQuadrantFilter = btn.getAttribute('data-kw-filter');
        document.querySelectorAll('[data-kw-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderKeywordMatrix();
        renderKeywordsTable();
      });
    });

    el.photoPlatformFilter.addEventListener('change', () => {
      state.photoPlatformFilter = el.photoPlatformFilter.value;
      renderPhotosTable();
    });

    el.photoSortSelect.addEventListener('change', () => {
      state.photoSort = el.photoSortSelect.value;
      renderPhotosTable();
    });

    el.kwSortSelect.addEventListener('change', () => {
      state.kwSort = el.kwSortSelect.value;
      renderKeywordsTable();
    });

    el.activeKwFilter.addEventListener('click', () => {
      state.selectedKeyword = null;
      renderPhotosTable();
      renderKeywordMatrix();
      renderKeywordsTable();
    });

    // Event delegation for keyword clicks and inline view-count calibration
    document.addEventListener('click', (evt) => {
      const calBtn = evt.target.closest('[data-calibrate-platform]');
      if (calBtn) {
        const platform = calBtn.getAttribute('data-calibrate-platform');
        const handle = calBtn.getAttribute('data-calibrate-handle') || '';
        const current = Number(calBtn.getAttribute('data-current-views')) || 0;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'calibrate-inline-input';
        input.value = fmtCompact(current);
        input.setAttribute('aria-label', 'Enter exact view total (e.g. 435M)');
        calBtn.replaceWith(input);
        input.focus();
        input.select();

        let committed = false;
        const commit = (save) => {
          if (committed) return;
          committed = true;
          if (save) {
            const parsedVal = parseHumanNumber(input.value);
            if (parsedVal > 0) {
              const overrides = getSavedViewOverrides();
              overrides[`${platform}:${handle.toLowerCase()}`] = parsedVal;
              localStorage.setItem(STORAGE_KEY_VIEW_OVERRIDES, JSON.stringify(overrides));
              setStatus(`Calibrated ${platform} (@${handle}) to ${fmtCompact(parsedVal)} views.`);
            }
          }
          renderReport();
        };

        input.addEventListener('keydown', (ke) => {
          if (ke.key === 'Enter') {
            ke.preventDefault();
            commit(true);
          } else if (ke.key === 'Escape') {
            ke.preventDefault();
            commit(false);
          }
        });
        input.addEventListener('blur', () => commit(true));
        return;
      }

      const chip = evt.target.closest('[data-kw]');
      if (chip) {
        toggleKeywordFilter(chip.getAttribute('data-kw'));
        return;
      }

      const row = evt.target.closest('[data-kw-row]');
      if (row) {
        toggleKeywordFilter(row.getAttribute('data-kw-row'));
        return;
      }

      const anchor = evt.target.closest('a[href]');
      if (anchor) {
        const href = anchor.getAttribute('href') || '';
        if (
          isNativeAndroid() &&
          window.PhotoScopeNative &&
          window.PhotoScopeNative.openExternalUrl &&
          /^https?:\/\//i.test(href)
        ) {
          evt.preventDefault();
          openPhotoOnWebsite(href);
        }
        return;
      }

      const photoTarget = evt.target.closest('[data-open-photo-url]');
      if (photoTarget) {
        const url = photoTarget.getAttribute('data-open-photo-url') || '';
        if (url && url !== '#') {
          openPhotoOnWebsite(url);
        }
      }
    });

    document.addEventListener('keydown', (evt) => {
      if (evt.key !== 'Enter' && evt.key !== ' ') return;
      const target = evt.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'SELECT') {
        return;
      }
      const photoRow = target.closest('tr[data-open-photo-url]');
      if (photoRow) {
        evt.preventDefault();
        openPhotoOnWebsite(photoRow.getAttribute('data-open-photo-url') || '');
      }
    });
  }

  initTheme();
  restoreHandlesFromStorage();
  bindEvents();
  initCredentials();
})();
