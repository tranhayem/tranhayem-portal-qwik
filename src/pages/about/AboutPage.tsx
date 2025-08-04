import { component$ } from "@builder.io/qwik";

import { useTranslation, type Lang } from "~/i18n";

export const AboutPage = component$(({ lang }: { lang: Lang }) => {
  const { translate } = useTranslation(lang);

  return (
    <>
      <h1>{translate("about.title")}</h1>
      <p>{translate("about.content")}</p>
    </>
  );
});
