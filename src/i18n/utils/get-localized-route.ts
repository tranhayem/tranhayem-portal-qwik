import type { Lang } from "../config";
import translations from "../translations";

export const getLocalizedRoute = (lang: Lang, key: string): string => {
  return `/${lang}/${translations[lang]?.routes?.[key] ?? key}`;
};
