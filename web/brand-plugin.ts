import type { Plugin } from 'vite';
import path from 'node:path';
import { brand } from './src/lib/branding.ts';

const logoPattern = /immich-(logo(?:-(?:inline|stacked|futo)-(?:light|dark))?\.svg)$/;
const translationPattern = /\/i18n\/\w+\.json$/;
const logoComponentPattern = /@immich\/ui\/dist\/components\/Logo\/Logo\.svelte$/;

const possessive = brand.name.endsWith('s') ? `${brand.name}’` : `${brand.name}s`;
const rename = (text: string) =>
  text.replaceAll(/Immich['’]?s\b/g, () => possessive).replaceAll('Immich', () => brand.name);

/** Applies the brand to things we do not own: translations and the logo of `@immich/ui`. */
export const branding = (): Plugin => ({
  name: 'photon:branding',
  enforce: 'pre',
  resolveId: {
    filter: { id: logoPattern },
    handler: (source) => {
      const match = logoPattern.exec(source);
      return match && path.join(import.meta.dirname, 'src/lib/assets/brand', match[1].replace('futo', 'stacked'));
    },
  },
  transform: {
    filter: { id: [translationPattern, logoComponentPattern] },
    handler: (code) => ({ code: rename(code), map: null }),
  },
});
