import en from "./lang/en.json";
import vi from "./lang/vi.json";
import type { Lang } from "./config";

const translations: Record<Lang, any> = {
  vi,
  en,
  fr: en,
  ja: en,
  ko: en,
  zh: en,
  es: en,
  de: en,
  ru: en,
  it: en,
};

export default translations;
