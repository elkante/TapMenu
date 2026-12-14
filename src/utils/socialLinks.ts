export type SocialPlatform = 'instagram' | 'tiktok';

/**
 * Normalizes a handle, partial domain, or full URL into a valid HTTPS profile URL.
 * Returns an empty string when input is blank.
 */
export function normalizeSocialUrl(raw: string | undefined | null, platform: SocialPlatform): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (platform === 'instagram') {
    if (/^(www\.)?instagram\.com\//i.test(trimmed)) {
      return `https://${trimmed.replace(/^www\./i, '')}`;
    }
    const handle = trimmed.replace(/^[@/]+/, '').replace(/\/+$/, '');
    return handle ? `https://instagram.com/${handle}` : '';
  }

  if (/^(www\.)?tiktok\.com\//i.test(trimmed)) {
    return `https://${trimmed.replace(/^www\./i, '')}`;
  }
  const handle = trimmed.replace(/^[@/]+/, '').replace(/\/+$/, '');
  return handle ? `https://tiktok.com/@${handle}` : '';
}

/**
 * Extracts the clean username/handle from a stored URL or handle for editing inputs.
 */
export function extractSocialHandle(raw: string | undefined | null, platform: SocialPlatform): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';

  if (platform === 'instagram') {
    return trimmed
      .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '')
      .replace(/^[@/]+/, '');
  }

  return trimmed
    .replace(/^(https?:\/\/)?(www\.)?tiktok\.com\/@?/i, '')
    .replace(/^[@/]+/, '');
}
