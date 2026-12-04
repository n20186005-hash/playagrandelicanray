import en from './guides.en.json';
import zh from './guides.zh.json';
import { guides } from './es-guides';
import { visitDetails } from './visit-details';
import { practicalDetails } from './practical-details';

export const localizedGuides = { en, zh };
export type GuideLocale = 'es' | keyof typeof localizedGuides;
export function guideLocales(slug: string): GuideLocale[] {
  return ['es', ...(['en', 'zh'] as const).filter((lang) => Object.hasOwn(localizedGuides[lang], slug))];
}

export function guideFor(slug: string, lang: GuideLocale) {
  if (lang === 'es') return { guide: guides[slug], detail: visitDetails[slug], practical: practicalDetails[slug] };
  const entries: Record<string, ReturnType<typeof spanishGuide>> = localizedGuides[lang];
  return entries[slug];
}

function spanishGuide(slug: string) {
  return { guide: guides[slug], detail: visitDetails[slug], practical: practicalDetails[slug] };
}
