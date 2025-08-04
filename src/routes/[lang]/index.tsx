import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

import { getValidLang, translations } from "~/i18n";

import { HomePage } from "~/pages/home/HomePage";

export default component$(() => <HomePage />);

export const head: DocumentHead = ({ params }) => {
  const lang = getValidLang(params.lang);
  const t = translations[lang];

  return {
    title: t.home.title,
    meta: [
      {
        name: "description",
        content: t.home.description,
      },
    ],
  };
};
