import type { Lang } from "../config";
import translations from "../translations";

export const useTranslation = (lang: Lang = "vi") => {
  const translate = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[lang];

    for (const k of keys) {
      if (value && typeof value === "object") {
        value = value[k];
      } else {
        return key;
      }
    }

    return typeof value === "string" ? value : key;
  };

  return { translate };
};
