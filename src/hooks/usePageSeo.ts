import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  keywords?: string;
}

export function usePageSeo({ title, description, keywords }: PageSeoOptions): void {
  useEffect(() => {
    document.title = title;
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta('description', description);
    if (keywords) setMeta('keywords', keywords);
  }, [title, description, keywords]);
}
