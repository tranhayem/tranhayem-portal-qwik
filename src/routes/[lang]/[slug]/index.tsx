import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { routeLoader$ } from "@builder.io/qwik-city";

import {
  buildReverseRouteMap,
  getValidLang,
  routeSlugToPage,
  translations,
  type Lang,
} from "~/i18n";

export const usePageData = routeLoader$(({ params, redirect }) => {
  const lang = getValidLang(params.lang);
  const slug = params.slug;

  const reverseMap = buildReverseRouteMap(lang);
  const pageKey = reverseMap[slug] || "404";

  if (pageKey === "404" && slug !== "404") {
    throw redirect(302, `/${lang}/404`);
  }

  return {
    lang,
    slug,
    pageKey,
  };
});

export default component$(() => {
  const pageData = usePageData();
  const { lang, pageKey } = pageData.value;

  const componentKey = pageKey in routeSlugToPage ? pageKey : "404";
  const PageComponent =
    routeSlugToPage[componentKey as keyof typeof routeSlugToPage];

  return <PageComponent lang={lang as Lang} />;
});

export const head: DocumentHead = ({ resolveValue }) => {
  const pageData = resolveValue(usePageData);
  const lang = pageData.lang as Lang;
  const t = translations[lang] || translations.vi;

  const pageKey = pageData.pageKey;
  const isValidPage =
    pageKey && pageKey !== "404" && pageKey in routeSlugToPage;

  if (!isValidPage) {
    return {
      title: t["not-found"]?.title || "Page Not Found",
      meta: [
        {
          name: "description",
          content:
            t["not-found"]?.content ||
            "The page you are looking for does not exist.",
        },
        {
          name: "robots",
          content: "noindex,nofollow",
        },
      ],
    };
  }

  const pageTitle = t[pageKey]?.title || t.home?.title || "Page";
  const pageDescription = t[pageKey]?.description || t.home?.description || "";

  return {
    title: pageTitle,
    meta: [
      {
        name: "description",
        content: pageDescription,
      },
      {
        name: "robots",
        content: "index,follow",
      },
    ],
  };
};
