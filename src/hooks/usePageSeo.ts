import { useEffect } from 'react';
import { BRAND } from '../config/brand';
import { ALL_ONPAGE_SEO_KEYWORDS_STRING } from '../data/seoCoverage';

interface PageSeoOptions {
  title: string;
  description: string;
  keywords?: string;
}

export function usePageSeo({ title, description, keywords }: PageSeoOptions): void {
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const canonicalHref = `${BRAND.website}${window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords || ALL_ONPAGE_SEO_KEYWORDS_STRING);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalHref);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
  }, [title, description, keywords]);
}
