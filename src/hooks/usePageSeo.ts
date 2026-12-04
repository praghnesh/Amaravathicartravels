import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  keywords?: string;
}

export function usePageSeo({ title, description, keywords }: PageSeoOptions): void {
  useEffect(() => {
    document.title = title;

    const updateMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    updateMeta('description', description);
    if (keywords) {
      updateMeta('keywords', keywords);
    }
  }, [title, description, keywords]);
}
