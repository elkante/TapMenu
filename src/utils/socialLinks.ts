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
