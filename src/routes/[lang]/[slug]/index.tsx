import { component$ } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";
import { useLocation } from "@builder.io/qwik-city";

import { getValidLang, routeSlugToPage, translations } from "~/i18n";

export const onGet: RequestHandler = ({ params }) => {
  const lang = getValidLang(params.lang);
  const slug = params.slug;

  const t = translations[lang]?.routes;
  if (!t) return;

  const reverseMap = Object.entries(t).reduce(
    (acc, [key, val]) => {
      acc[val as string] = key;
      return acc;
    },
    {} as Record<string, string>
  );

  const pageKey = reverseMap[slug];
  if (!pageKey || !(pageKey in routeSlugToPage)) {
    return;
  }
};

export default component$(() => {
  const location = useLocation();
  const lang = getValidLang(location.params.lang);
  const slug = location.params.slug;

  const t = translations[lang]?.routes ?? {};
  const reverseMap = Object.entries(t).reduce(
    (acc, [key, val]) => {
      acc[val as string] = key;
      return acc;
    },
    {} as Record<string, string>
  );

  const pageKey =
    reverseMap[slug] && reverseMap[slug] in routeSlugToPage
      ? reverseMap[slug]
      : 404;

  const PageComponent =
    routeSlugToPage[pageKey as keyof typeof routeSlugToPage];

  return <PageComponent lang={lang} />;
});
