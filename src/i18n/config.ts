export const supportedLangs = [
  "vi",
  "en",
  "fr",
  "ja",
  "ko",
  "zh",
  "es",
  "de",
  "ru",
  "it",
] as const;

export type Lang = (typeof supportedLangs)[number];

export const defaultLang: Lang = "vi";
export const fallbackLang: Lang = "en";

export const langMetadata: Record<
  Lang,
  { name: string; nativeName: string; dir: "ltr" | "rtl" }
> = {
  vi: { name: "Vietnamese", nativeName: "Tiếng Việt", dir: "ltr" },
  en: { name: "English", nativeName: "English", dir: "ltr" },
  fr: { name: "French", nativeName: "Français", dir: "ltr" },
  ja: { name: "Japanese", nativeName: "日本語", dir: "ltr" },
  ko: { name: "Korean", nativeName: "한국어", dir: "ltr" },
  zh: { name: "Chinese", nativeName: "中文", dir: "ltr" },
  es: { name: "Spanish", nativeName: "Español", dir: "ltr" },
  de: { name: "German", nativeName: "Deutsch", dir: "ltr" },
  ru: { name: "Russian", nativeName: "Русский", dir: "ltr" },
  it: { name: "Italian", nativeName: "Italiano", dir: "ltr" },
};
