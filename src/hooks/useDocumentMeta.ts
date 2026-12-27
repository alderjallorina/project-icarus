import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '@/data/site';

interface DocumentMetaOptions {
  title?: string;
  description?: string;
  canonicalPath?: string;
}

function buildCanonicalUrl(pathname: string): string {
  const base = SITE_CONFIG.metadata.publicBaseUrl.replace(/\/+$/, '');
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  return trimmed ? `${base}/${trimmed}/` : `${base}/`;
}

/**
 * Synchronizes document title, meta description, canonical URL, and Open Graph tags.
 */
export function useDocumentMeta({
  title,
  description,
  canonicalPath,
}: DocumentMetaOptions) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${SITE_CONFIG.brandName}`
      : SITE_CONFIG.metadata.defaultTitle;

    document.title = fullTitle;

    const metaDesc = description || SITE_CONFIG.metadata.defaultDescription;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', metaDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDesc);

    const canonicalUrl = buildCanonicalUrl(canonicalPath ?? pathname);
    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [canonicalPath, description, pathname, title]);
}
