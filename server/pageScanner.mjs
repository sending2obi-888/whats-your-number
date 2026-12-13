import fs from 'node:fs';
import { chromium } from 'playwright-core';

const CHROMIUM_CANDIDATES = [
  process.env.CHROMIUM_PATH,
  '/opt/ms-playwright/chromium-1255/chrome-linux64/chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome'
].filter(Boolean);

const DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export const PLATFORM_SPECS = {
  unsplash: {
    id: 'unsplash',
    label: 'Unsplash',
    buildUrl: (h) => `https://unsplash.com/@${h}`
  },
  pexels: {
    id: 'pexels',
    label: 'Pexels',
    buildUrl: (h) => `https://www.pexels.com/@${h}/`
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    buildUrl: (h) => `https://www.instagram.com/${h}/`
  },
  facebook: {
    id: 'facebook',
    label: 'Facebook',
    buildUrl: (h) => `https://www.facebook.com/${h}/`
  },
  twitter: {
    id: 'twitter',
    label: 'X / Twitter',
    buildUrl: (h) => `https://x.com/${h}`
  }
};

export function normalizeHandle(platform, rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return '';
  let val = rawValue.trim();
  if (!val) return '';

  // Strip full URLs if pasted
  try {
    if (/^https?:\/\//i.test(val)) {
      const u = new URL(val);
      const parts = u.pathname.split('/').filter(Boolean);
      val = parts[0] || '';
    } else if (val.includes('.com/')) {
      const after = val.split('.com/')[1] || '';
      val = after.split('/')[0] || '';
    }
  } catch {
    // keep raw string
  }

  val = val.replace(/^@+/, '').replace(/\/+$/, '').split('?')[0].trim();
  return val;
}

let sharedBrowserPromise = null;

function findChromiumExecutable() {
  for (const candidate of CHROMIUM_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

async function getBrowser() {
  const executablePath = findChromiumExecutable();
  if (!executablePath) return null;

  if (!sharedBrowserPromise) {
    sharedBrowserPromise = chromium
      .launch({
        executablePath,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
      })
      .catch((err) => {
        sharedBrowserPromise = null;
        console.warn('Chromium launch fallback to HTTP fetch:', err.message);
        return null;
      });
  }
  return sharedBrowserPromise;
}

async function scanWithHttpFetch(spec, handle, url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': DESKTOP_UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      redirect: 'follow',
      signal: controller.signal
    });
    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const metaMatches = [...html.matchAll(/<meta\s+[^>]*?(?:name|property)=["']([^"']+)["'][^>]*?content=["']([^"']*?)["'][^>]*>/gi)];
    const metaReverse = [...html.matchAll(/<meta\s+[^>]*?content=["']([^"']*?)["'][^>]*?(?:name|property)=["']([^"']+)["'][^>]*>/gi)];

    const meta = {};
    for (const m of metaMatches) meta[m[1].toLowerCase()] = decodeEntities(m[2]);
    for (const m of metaReverse) meta[m[2].toLowerCase()] = decodeEntities(m[1]);

    const alts = [...html.matchAll(/<img\s+[^>]*?alt=["']([^"']{4,260})["'][^>]*>/gi)]
      .map((m) => decodeEntities(m[1]).trim())
      .filter((a) => !/avatar|profile picture|logo|icon/i.test(a));

    const ldMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      .map((m) => m[1].trim().slice(0, 2000));

    const strippedText = decodeEntities(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    ).slice(0, 3500);

    return {
      platform: spec.id,
      platformLabel: spec.label,
      handle,
      url,
      httpStatus: res.status,
      method: 'http-html',
      title: titleMatch ? decodeEntities(titleMatch[1]).trim() : '',
      meta,
      jsonLd: ldMatches.slice(0, 3),
      extractedPhotos: [...new Set(alts)].slice(0, 24).map((alt, idx) => ({
        index: idx + 1,
        description: alt
      })),
      visibleStatsSnippets: extractStatLines(strippedText),
      textExcerpt: strippedText
    };
  } catch (err) {
    return {
      platform: spec.id,
      platformLabel: spec.label,
      handle,
      url,
      httpStatus: 0,
      method: 'url-only',
      error: err.message,
      title: '',
      meta: {},
      jsonLd: [],
      extractedPhotos: [],
      visibleStatsSnippets: [],
      textExcerpt: ''
    };
  } finally {
    clearTimeout(timer);
  }
}

function decodeEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractStatLines(text = '') {
  const matches = text.match(
    /\b\d[\d,.]*\s*[KMBkmb]?\s*(?:views|impressions|downloads|likes|photos|posts|followers|tweets)\b/gi
  );
  return [...new Set(matches || [])].slice(0, 20);
}

function isAntiBotGate(title = '', content = '') {
  const combined = `${title} ${content.slice(0, 1500)}`.toLowerCase();
  return (
    combined.includes('checking your browser') ||
    combined.includes('just a moment...') ||
    combined.includes('/cmd/anubis/') ||
    combined.includes('verify you are human') ||
    combined.includes('cf-browser-verification')
  );
}

async function tryOfficialUnsplashApi(handle, url) {
  const accessKey = (process.env.UNSPLASH_ACCESS_KEY || '').trim();
  if (!accessKey) return null;

  try {
    const headers = {
      Authorization: `Client-ID ${accessKey}`,
      'Accept-Version': 'v1'
    };
    const [userRes, statsRes, photosRes] = await Promise.all([
      fetch(`https://api.unsplash.com/users/${encodeURIComponent(handle)}`, { headers }),
      fetch(`https://api.unsplash.com/users/${encodeURIComponent(handle)}/statistics`, { headers }),
      fetch(
        `https://api.unsplash.com/users/${encodeURIComponent(handle)}/photos?per_page=24&order_by=popular&stats=true`,
        { headers }
      )
    ]);

    if (!userRes.ok || !statsRes.ok) return null;
    const user = await userRes.json();
    const stats = await statsRes.json();
    const photos = photosRes.ok ? await photosRes.json() : [];

    const computePeriodDelta = (histObj) => {
      const vals = histObj?.values;
      if (!Array.isArray(vals) || vals.length < 4) return undefined;
      const mid = Math.floor(vals.length / 2);
      const prior = vals.slice(0, mid).reduce((s, v) => s + (Number(v?.value) || 0), 0);
      const recent = vals.slice(mid).reduce((s, v) => s + (Number(v?.value) || 0), 0);
      return recent - prior;
    };

    const extractedPhotos = (Array.isArray(photos) ? photos : []).map((p, idx) => ({
      index: idx + 1,
      description: p.description || p.alt_description || `Unsplash photo ${p.id}`,
      photoUrl: p.links?.html || url,
      exactViews: p.statistics?.views?.total,
      exactDownloads: p.statistics?.downloads?.total,
      exactViewsChange: computePeriodDelta(p.statistics?.views?.historical),
      exactDownloadsChange: computePeriodDelta(p.statistics?.downloads?.historical),
      exactLikes: p.likes,
      tags: (p.tags || []).map((t) => t.title).filter(Boolean)
    }));

    const allTags = [
      ...(user.tags?.custom || []).map((t) => t.title),
      ...(user.tags?.aggregated || []).map((t) => t.title)
    ].filter(Boolean);

    return {
      platform: 'unsplash',
      platformLabel: 'Unsplash',
      handle,
      url,
      httpStatus: 200,
      method: 'unsplash-official-api',
      exactApiStats: {
        totalViews: Number(stats?.views?.total) || 0,
        totalDownloads: Number(stats?.downloads?.total) || 0,
        totalPhotos: Number(user?.total_photos) || extractedPhotos.length,
        totalLikes: Number(user?.total_likes) || 0,
        followersCount: Number(user?.followers_count) || 0
      },
      title: `${user.name || handle} (@${handle}) | Unsplash`,
      meta: { description: user.bio || '' },
      jsonLd: [],
      profileTags: [...new Set(allTags)].slice(0, 30),
      extractedPhotos,
      visibleStatsSnippets: [
        `${stats?.views?.total || 0} views`,
        `${stats?.downloads?.total || 0} downloads`,
        `${user?.total_photos || 0} photos`
      ],
      textExcerpt: `${user.name || handle}: ${user.bio || ''}`
    };
  } catch {
    return null;
  }
}

async function scanSinglePlatform(browser, platformId, handle) {
  const spec = PLATFORM_SPECS[platformId];
  const url = spec.buildUrl(handle);

  if (platformId === 'unsplash') {
    const official = await tryOfficialUnsplashApi(handle, url);
    if (official) return official;
  }

  if (!browser) {
    return scanWithHttpFetch(spec, handle, url);
  }

  let context = null;
  try {
    context = await browser.newContext({
      userAgent: DESKTOP_UA,
      viewport: { width: 1366, height: 900 },
      locale: 'en-US'
    });
    const page = await context.newPage();

    // Skip heavy media/fonts so scanning completes rapidly
    await page.route('**/*', (route) => {
      const type = route.request().resourceType();
      if (type === 'media' || type === 'font') {
        return route.abort();
      }
      return route.continue();
    });

    const response = await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 8500
    });

    // Immediately detect anti-bot or proof-of-work gates and stop without waiting or bypassing
    const initialCheck = await page.evaluate(() => ({
      title: document.title || '',
      headHtml: (document.documentElement?.innerHTML || '').slice(0, 1500)
    }));
    if (isAntiBotGate(initialCheck.title, initialCheck.headHtml)) {
      return {
        platform: spec.id,
        platformLabel: spec.label,
        handle,
        url,
        httpStatus: response ? response.status() : 403,
        method: 'search-grounded (page anti-bot gated)',
        antiBotGated: true,
        title: '',
        meta: {},
        jsonLd: [],
        profileTags: [],
        extractedPhotos: [],
        visibleStatsSnippets: [],
        textExcerpt: ''
      };
    }

    // Brief settle + light scroll to hydrate lazy photo grids
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollBy(0, 750)).catch(() => {});
    await page.waitForTimeout(400);

    const domSnapshot = await page.evaluate(() => {
      const meta = {};
      document.querySelectorAll('meta[name], meta[property]').forEach((el) => {
        const key = (el.getAttribute('name') || el.getAttribute('property') || '').toLowerCase();
        const content = el.getAttribute('content') || '';
        if (key && content) meta[key] = content.slice(0, 500);
      });

      const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .map((s) => (s.textContent || '').trim().slice(0, 2000))
        .filter(Boolean)
        .slice(0, 3);

      const profileTags = Array.from(
        document.querySelectorAll('a[href*="/s/photos/"], a[href*="/search/"], a[href*="/explore/tags/"], a[href*="hashtag"]')
      )
        .map((a) => (a.innerText || '').trim())
        .filter((t) => t.length >= 2 && t.length <= 45)
        .slice(0, 30);

      const seenMap = new Map();
      const photoSelectors = [
        'figure',
        'article',
        'a[itemprop="contentUrl"]',
        'a[href*="/photo/"]',
        'a[href*="/p/"]',
        'a[href*="/reel/"]',
        'a[href*="/status/"]',
        'img[srcset]',
        'img[alt]'
      ];
      document.querySelectorAll(photoSelectors.join(', ')).forEach((node) => {
        if (seenMap.size >= 24) return;
        const img = node.tagName === 'IMG' ? node : node.querySelector('img[srcset], img[alt], img');
        const alt = (img?.getAttribute('alt') || '').trim();
        const linkEl =
          node.tagName === 'A'
            ? node
            : node.querySelector('a[itemprop="contentUrl"], a[href*="/photos/"]:not([href*="/s/photos/"]), a[href*="/photo/"], a[href*="/p/"], a[href*="/status/"], a[href]');
        const href = linkEl ? linkEl.href : '';
        if (href.includes('/s/photos/')) return;

        const cardText = (node.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 240);
        const desc = alt || cardText;
        if (!desc || desc.length < 5) return;
        if (/^(avatar|profile|logo|icon|verified|go to .* profile)/i.test(desc)) return;
        const key = desc.slice(0, 100).toLowerCase();
        const existing = seenMap.get(key);
        if (!existing || (!existing.photoUrl && href)) {
          seenMap.set(key, {
            description: desc.slice(0, 260),
            contextText: cardText && cardText !== desc ? cardText : undefined,
            photoUrl: href || existing?.photoUrl || undefined
          });
        }
      });
      const photos = Array.from(seenMap.values());

      const bodyText = (document.body?.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 4000);
      return {
        title: document.title || '',
        meta,
        jsonLd,
        profileTags: [...new Set(profileTags)],
        photos,
        bodyText
      };
    });

    return {
      platform: spec.id,
      platformLabel: spec.label,
      handle,
      url,
      httpStatus: response ? response.status() : 200,
      method: 'chromium-dom',
      title: domSnapshot.title,
      meta: domSnapshot.meta,
      jsonLd: domSnapshot.jsonLd,
      profileTags: domSnapshot.profileTags,
      extractedPhotos: domSnapshot.photos.map((p, idx) => ({ index: idx + 1, ...p })),
      visibleStatsSnippets: extractStatLines(
        `${domSnapshot.title} ${Object.values(domSnapshot.meta).join(' ')} ${domSnapshot.bodyText}`
      ),
      textExcerpt: domSnapshot.bodyText
    };
  } catch (err) {
    // Fallback cleanly to HTTP fetch
    return scanWithHttpFetch(spec, handle, url);
  } finally {
    if (context) {
      await context.close().catch(() => {});
    }
  }
}

export async function scanAllUserProfiles(usernames = {}) {
  const activeEntries = Object.keys(PLATFORM_SPECS)
    .map((platformId) => ({
      platformId,
      handle: normalizeHandle(platformId, usernames[platformId])
    }))
    .filter((e) => e.handle.length > 0);

  if (activeEntries.length === 0) {
    throw new Error('Enter at least one username across Unsplash, Pexels, Instagram, Facebook, or X/Twitter.');
  }

  const browser = await getBrowser();
  const scans = await Promise.all(
    activeEntries.map((entry) => scanSinglePlatform(browser, entry.platformId, entry.handle))
  );

  return scans;
}
