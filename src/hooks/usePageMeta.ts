import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

function setMetaContent(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageMeta({ title, description }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;
    setMetaContent('meta[name="description"]', 'name', 'description', description);
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaContent(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    );
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaContent(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    );
  }, [title, description]);
}
