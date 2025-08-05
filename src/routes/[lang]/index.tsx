import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { routeLoader$ } from "@builder.io/qwik-city";

import { getValidLang, translations } from "~/i18n";

import { HomePage } from "~/pages/home/HomePage";

export const useHomeData = routeLoader$(({ params }) => {
  const lang = getValidLang(params.lang);
  return { lang };
});

export default component$(() => {
  const homeData = useHomeData();
  const { lang } = homeData.value;
  return <HomePage lang={lang} />;
});

export const head: DocumentHead = ({ resolveValue }) => {
  const homeData = resolveValue(useHomeData);
  const lang = homeData.lang;
  const t = translations[lang] || translations.vi;

  return {
    title: t.home?.title || "Home",
    meta: [
      {
        name: "description",
        content: t.home?.description || "Welcome!",
      },
      {
        name: "robots",
        content: "index,follow",
      },
      {
        property: "og:title",
        content: t.home?.title || "Home",
      },
      {
        property: "og:description",
        content: t.home?.description || "Welcome!",
      },
    ],
  };
};
