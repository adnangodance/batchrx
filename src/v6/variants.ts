// Pages built on Version 6. Every one of them shows this list under the "Version 6" menu,
// so a new variant only needs a line here (and its page under src/pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const v6Variants: [name: string, href: string][] = [
  ['Version 6', `${base}/version-6`],
  ['Version 6 - 1', `${base}/version-6-1`],
  ['Version 6 - 2 Codex', `${base}/version-6-2`],
  ['Version 6 - 3 Agy', `${base}/version-6-3-agy`],
  ['Version 6 - 4 Fable', `${base}/version-6-4-fable`],
  ['Version 6 - 5 Neon', `${base}/version-6-5-neon`],
  ['Version 6 - 6.2 Astra', `${base}/version-6-6-2-astra`],
  ['Version 6 - 7', `${base}/version-6-7`],
  ['Version 6 - 8', `${base}/version-6-8`],
  ['Version 6 - 9', `${base}/version-6-9`],
  ['Version 6 - 10', `${base}/version-6-10`],
];
