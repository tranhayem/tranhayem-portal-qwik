import { component$ } from "@builder.io/qwik";
import { type RequestHandler } from "@builder.io/qwik-city";

import { isValidLang } from "~/i18n";

export const onGet: RequestHandler = ({ request, redirect }) => {
  const acceptLang = request.headers.get("accept-language") || "";
  const rawLangs = acceptLang.split(",").map((l) => l.split(";")[0].trim());
  let fallbackLang: string | undefined;

  for (const langCode of rawLangs) {
    const short = langCode.slice(0, 2);
    if (isValidLang(short)) {
      fallbackLang = short;
      break;
    }
  }

  const defaultLang = fallbackLang ?? "en";
  throw redirect(302, `/${defaultLang}`);
};

export default component$(() => {
  return null;
});
