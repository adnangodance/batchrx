// Pages built on Version 10. Every one of them shows this list under the "Version 10" menu,
// so a new variant only needs a line here (and its page under src/pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const v10Variants: [name: string, href: string][] = [
  ['Version 10', `${base}/version-10`],
  ['Version 10 - 1', `${base}/version-10-1`],
  ['Version 10 - 2 Codex', `${base}/version-10-2`],
  ['Version 10 - 3 Agy', `${base}/version-10-3-agy`],
  ['Version 10 - 4 Fable', `${base}/version-10-4-fable`],
  ['Version 10 - 5 Neon', `${base}/version-10-5-neon`],
  ['Version 10 - 6.2 Astra', `${base}/version-10-6-2-astra`],
  ['Version 10 - 7', `${base}/version-10-7`],
  ['Version 10 - 8', `${base}/version-10-8`],
  ['Version 10 - 9', `${base}/version-10-9`],
  ['Version 10 - 10', `${base}/version-10-10`],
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

// The BatchRx mark, as drawn in the Version 10 nav and footer.
export const LOGO =
  'M18.39 4.53 15.7 1.84a2.6 2.6 0 0 0-3.68 0L9.34 4.53a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM10.89 12.03 8.2 9.34a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM25.89 12.03 23.2 9.34a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67ZM18.39 19.53l-2.69-2.69a2.6 2.6 0 0 0-3.67 0l-2.69 2.69a2.6 2.6 0 0 0 0 3.67l2.69 2.69a2.6 2.6 0 0 0 3.67 0l2.69-2.69a2.6 2.6 0 0 0 0-3.67Z';
