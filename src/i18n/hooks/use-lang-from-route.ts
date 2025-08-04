import { useLocation } from "@builder.io/qwik-city";

import type { Lang } from "../config";
import { getValidLang } from "../utils/get-valid-lang";

export const useLangFromRoute = (): Lang => {
  const loc = useLocation();
  return getValidLang(loc.params.lang);
};
