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

export const defaultLang: Lang = "en";
