import { component$ } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";

import { getValidLang } from "~/i18n";

import { NotFoundPage } from "~/pages/404/NotFoundPage";

export const useLang = routeLoader$(({ params, redirect }) => {
  const lang = getValidLang(params.lang);
  if (params.catchall !== "404") {
    throw redirect(302, `/${lang}/404`);
  }
  return { lang };
});

export default component$(() => {
  const { value } = useLang();
  return <NotFoundPage lang={value.lang} />;
});
