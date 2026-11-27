/**
 * Tiny event bus so non-DOM surfaces (the WebGL canvas) can ask the custom
 * cursor to show a label such as "View" or "Drag".
 */
export const CURSOR_EVENT = 'xtra:cursor-label';

export function setCursorLabel(label: string | null): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(CURSOR_EVENT, { detail: label }));
}
