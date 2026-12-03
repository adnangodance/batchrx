// Pages built on Version 12. Every one of them shows this list under the "Version 12" menu,
// so a new variant only needs a line here (and its page under src/pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const v12Variants: [name: string, href: string][] = [
  ['Version 12', `${base}/version-12`],
  ['Version 12 - 1', `${base}/version-12-1`],
  ['Version 12 - 2 Codex', `${base}/version-12-2`],
  ['Version 12 - 3 Agy', `${base}/version-12-3-agy`],
  ['Version 12 - 4 Fable', `${base}/version-12-4-fable`],
  ['Version 12 - 5 Neon', `${base}/version-12-5-neon`],
  ['Version 12 - 6.2 Astra', `${base}/version-12-6-2-astra`],
  ['Version 12 - 7', `${base}/version-12-7`],
  ['Version 12 - 8', `${base}/version-12-8`],
  ['Version 12 - 9', `${base}/version-12-9`],
  ['Version 12 - 10', `${base}/version-12-10`],
];

// The top-level versions, as listed in every menu.
export const versions: [name: string, href: string][] = [
  ['Version 1', `${base}/`],
  ['Version 1B', `${base}/version-1b`],
  ['Version 2', `${base}/version-2`],
  ['Version 3', `${base}/version-3`],
  ['Version 4', `${base}/version-4`],
  ['Version 5', `${base}/version-5`],
  ['Version 6', `${base}/version-6`],
  ['Version 7', `${base}/version-7`],
  ['Version 8', `${base}/version-8`],
  ['Version 9', `${base}/version-9`],
  ['Version 10', `${base}/version-10`],
  ['Version 11', `${base}/version-11`],
  ['Version 12', `${base}/version-12`],
  ['Version 13', `${base}/version-13`],
  ['Version 14', `${base}/version-14`],
];

// The BatchRx mark, as drawn in the Version 12 nav and footer.
export const LOGO =
  'M18.39 4.53 15.7 1.84a2.6 2.6 0 0 0-3.68 0L9.34 4.53a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM10.89 12.03 8.2 9.34a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM25.89 12.03 23.2 9.34a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM18.39 19.53l-2.69-2.69a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67Z';

export const CHEV =
  '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4.5 2.5 3.5 3.5-3.5 3.5"/></svg>';

export const DOWN =
  '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5"/></svg>';
