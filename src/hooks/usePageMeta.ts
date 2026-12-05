import { useEffect } from 'react';
import { useSiteContent } from './useSiteContent';
import { PageSeo } from '../types/content';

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

export function applyMeta({ title, description }: PageSeo): void {
  document.title = title;
  setMetaContent('meta[name="description"]', 'name', 'description', description);
  setMetaContent('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaContent('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', description);
}

/** Pass the page key to use the editable SEO text, or a literal title/description. */
export function usePageMeta(
  source: keyof ReturnType<typeof useSiteContent>['seo'] | PageSeo
): void {
  const content = useSiteContent();
  const seo = typeof source === 'string' ? content.seo[source] : source;
  const { title, description } = seo;
  useEffect(() => {
    applyMeta({ title, description });
  }, [title, description]);
}
