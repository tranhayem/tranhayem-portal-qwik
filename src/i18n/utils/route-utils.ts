import type { Lang } from "../config";
import translations from "../translations";

const reverseRouteMapCache = new Map<Lang, Record<string, string>>();

export const buildReverseRouteMap = (lang: Lang): Record<string, string> => {
  if (reverseRouteMapCache.has(lang)) {
    return reverseRouteMapCache.get(lang)!;
  }

  const routes = translations[lang]?.routes ?? {};
  const reverseMap = Object.entries(routes).reduce(
    (acc, [key, val]) => {
      acc[val as string] = key;
      return acc;
    },
    {} as Record<string, string>
  );

  reverseRouteMapCache.set(lang, reverseMap);
  return reverseMap;
};

export const getLocalizedRoute = (lang: Lang, key: string): string => {
  const routes = translations[lang]?.routes;
  const slug = routes?.[key] ?? key;
  return `/${lang}/${slug}`;
};

export const clearRouteCache = () => {
  reverseRouteMapCache.clear();
};

export const getPageKeyFromSlug = (lang: Lang, slug: string): string | null => {
  const reverseMap = buildReverseRouteMap(lang);
  return reverseMap[slug] || null;
};
