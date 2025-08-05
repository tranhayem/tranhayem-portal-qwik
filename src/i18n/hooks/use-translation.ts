import type { Lang } from "../config";
import translations from "../translations";

export const useTranslation = (lang: Lang) => {
  const translate = (
    key: string,
    params?: Record<string, string | number>
  ): string => {
    const keys = key.split(".");
    let value: any = translations[lang];

    for (const k of keys) {
      if (value && typeof value === "object") {
        value = value[k];
      } else {
        return key;
      }
    }

    let result = typeof value === "string" ? value : key;

    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        result = result.replace(
          new RegExp(`\\{\\{${paramKey}\\}\\}`, "g"),
          String(paramValue)
        );
      });
    }

    return result;
  };

  return {
    translate,
    t: translate,
  };
};

export const getTranslation = (
  lang: Lang,
  key: string,
  params?: Record<string, string | number>
): string => {
  const keys = key.split(".");
  let value: any = translations[lang];

  for (const k of keys) {
    if (value && typeof value === "object") {
      value = value[k];
    } else {
      return key;
    }
  }

  let result = typeof value === "string" ? value : key;

  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      result = result.replace(
        new RegExp(`\\{\\{${paramKey}\\}\\}`, "g"),
        String(paramValue)
      );
    });
  }

  return result;
};
