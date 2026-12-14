export type SocialPlatform = 'instagram' | 'tiktok';

/**
 * Normalizes a handle, partial domain, or full/corrupted URL into a valid HTTPS profile URL.
 * Also self-heals double-prefixed URLs (e.g. https://instagram.com/instagram.com/user)
 * and stray @ signs on Instagram URLs.
 */
export function normalizeSocialUrl(raw: string | undefined | null, platform: SocialPlatform): string {
  let val = (raw || '').trim();
  if (!val) return '';

  if (platform === 'instagram') {
    // Preserve explicit post/reel/share links if valid
    if (/^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|stories)\//i.test(val)) {
      return val;
    }
    // Strip protocol and repeated instagram.com/ prefixes + leading @
    val = val.replace(/^https?:\/\//i, '');
    while (/^(www\.)?(instagram\.com|instagr\.am)\//i.test(val)) {
      val = val.replace(/^(www\.)?(instagram\.com|instagr\.am)\//i, '');
    }
    const handle = val.split(/[?#]/)[0].replace(/^[@/]+/, '').replace(/\/+$/, '');
    return handle ? `https://www.instagram.com/${handle}/` : '';
  }

  // TikTok: preserve short vm.tiktok.com or specific video links
  if (/^https?:\/\/(vm|vt)\.tiktok\.com\//i.test(val) || /^https?:\/\/(www\.)?tiktok\.com\/@[^/]+\/video\//i.test(val)) {
    return val;
  }
  val = val.replace(/^https?:\/\//i, '');
  while (/^(www\.)?tiktok\.com\//i.test(val)) {
    val = val.replace(/^(www\.)?tiktok\.com\//i, '');
  }
  const handle = val.split(/[?#]/)[0].replace(/^[@/]+/, '').replace(/\/+$/, '');
  return handle ? `https://www.tiktok.com/@${handle}` : '';
}

/**
 * Extracts the clean username/handle from a stored URL or handle for editing inputs.
 */
export function extractSocialHandle(raw: string | undefined | null, platform: SocialPlatform): string {
  let val = (raw || '').trim();
  if (!val) return '';

  val = val.replace(/^https?:\/\//i, '');
  if (platform === 'instagram') {
    while (/^(www\.)?(instagram\.com|instagr\.am)\//i.test(val)) {
      val = val.replace(/^(www\.)?(instagram\.com|instagr\.am)\//i, '');
    }
    return val.split(/[?#]/)[0].replace(/^[@/]+/, '').replace(/\/+$/, '');
  }

  while (/^(www\.)?tiktok\.com\//i.test(val)) {
    val = val.replace(/^(www\.)?tiktok\.com\//i, '');
  }
  return val.split(/[?#]/)[0].replace(/^[@/]+/, '').replace(/\/+$/, '');
}

/**
 * Returns true on mobile devices where same-tab navigation triggers OS Universal/App Links.
 */
export function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
}

/**
 * Attempts to open the native Instagram or TikTok app on mobile devices if installed,
 * falling back cleanly to the HTTPS profile URL when not installed or on desktop.
 * Returns true if custom deep-link handoff was initiated (caller should preventDefault).
 */
export function openSocialInAppOrWeb(
  rawUrl: string | undefined | null,
  platform: SocialPlatform
): boolean {
  const webUrl = normalizeSocialUrl(rawUrl, platform);
  if (!webUrl || typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  if (!isAndroid && !isIOS) {
    return false; // Desktop: let standard target="_blank" link open normally
  }

  const handle = extractSocialHandle(webUrl, platform);
  if (!handle || handle.includes('/')) {
    return false; // Let same-tab <a> navigation trigger OS Universal/App Links
  }

  if (platform === 'instagram') {
    if (isAndroid) {
      window.location.href = `intent://www.instagram.com/_u/${encodeURIComponent(handle)}/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      return true;
    }

    // iOS: try instagram:// deep link and fall back to webUrl if app isn't installed
    let cancelled = false;
    const cleanup = () => {
      document.removeEventListener('visibilitychange', cancelFallback);
      window.removeEventListener('pagehide', cancelFallback);
    };
    const cancelFallback = () => {
      if (document.hidden) {
        cancelled = true;
        cleanup();
      }
    };
    document.addEventListener('visibilitychange', cancelFallback);
    window.addEventListener('pagehide', cancelFallback);

    window.location.href = `instagram://user?username=${encodeURIComponent(handle)}`;
    setTimeout(() => {
      cleanup();
      if (!cancelled && !document.hidden) {
        window.location.href = webUrl;
      }
    }, 900);
    return true;
  }

  // TikTok: let same-tab <a> navigation to https://www.tiktok.com/@handle trigger
  // iOS Universal Links / Android App Links (works across all TikTok package variants: musically, trill, lite)
  return false;
}

/**
 * Normalizes a Google Maps / Google Review link, g.page shortlink, or Place ID.
 */
export function normalizeGoogleReviewUrl(raw: string | undefined | null): string {
  const val = (raw || '').trim();
  if (!val) return '';

  if (/^https?:\/\//i.test(val)) {
    return val;
  }
  if (/^(www\.)?(g\.page|maps\.app\.goo\.gl|goo\.gl|search\.google\.com|maps\.google\.com|google\.com)\//i.test(val)) {
    return `https://${val}`;
  }
  if (/^ChIJ[A-Za-z0-9_-]+$/.test(val)) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(val)}`;
  }
  return `https://www.google.com/search?q=${encodeURIComponent(`${val} reviews`)}`;
}
