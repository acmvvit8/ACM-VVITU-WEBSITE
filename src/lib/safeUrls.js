export function getHttpsUrl(value) {
  if (typeof value !== 'string') return null;

  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

export function getSanityPdfUrl(value) {
  const safeUrl = getHttpsUrl(value);
  if (!safeUrl) return null;

  const url = new URL(safeUrl);
  return url.hostname === 'cdn.sanity.io' &&
    url.pathname.toLowerCase().endsWith('.pdf')
    ? safeUrl
    : null;
}
