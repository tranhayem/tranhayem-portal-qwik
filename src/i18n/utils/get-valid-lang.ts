import { defaultLang, fallbackLang, Lang, supportedLangs } from "../config";

export const isValidLang = (lang: string): lang is Lang =>
  supportedLangs.includes(lang as Lang);

export const getValidLang = (raw: string | undefined): Lang =>
  isValidLang(raw ?? "") ? (raw as Lang) : defaultLang;

export const detectLangFromHeaders = (acceptLanguage: string): Lang => {
  if (!acceptLanguage) return fallbackLang;

  const rawLangs = acceptLanguage
    .split(",")
    .map((l) => l.split(";")[0].trim().toLowerCase())
    .map((l) => l.split("-")[0]);

  for (const langCode of rawLangs) {
    if (isValidLang(langCode)) {
      return langCode;
    }
  }

  return fallbackLang;
};
