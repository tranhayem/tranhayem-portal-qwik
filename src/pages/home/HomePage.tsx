import { component$ } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";

import { getValidLang, useTranslation } from "~/i18n";

export const HomePage = component$(() => {
  const loc = useLocation();
  const lang = getValidLang(loc.params.lang);
  const { translate: t } = useTranslation(lang);

  return (
    <>
      <h1>{t("home.title")}</h1>
      <p>{t("home.greeting")}</p>
    </>
  );
});
