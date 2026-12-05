import { useSyncExternalStore } from 'react';
import { getContent, subscribe } from '../lib/store';
import { SiteContent } from '../types/content';

export function useSiteContent(): SiteContent {
  return useSyncExternalStore(subscribe, getContent, getContent);
}
