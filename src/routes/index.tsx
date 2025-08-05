import { component$ } from "@builder.io/qwik";
import { type RequestHandler } from "@builder.io/qwik-city";

import { detectLangFromHeaders } from "~/i18n";

export const onGet: RequestHandler = ({ request, redirect }) => {
  const acceptLang = request.headers.get("accept-language") || "";
  const detectedLang = detectLangFromHeaders(acceptLang);

  throw redirect(302, `/${detectedLang}`);
};

export default component$(() => null);
