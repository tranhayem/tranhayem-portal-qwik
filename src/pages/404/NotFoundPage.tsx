import { component$ } from "@builder.io/qwik";

import { useTranslation, type Lang } from "~/i18n";

export const NotFoundPage = component$(({ lang }: { lang: Lang }) => {
  const { translate } = useTranslation(lang);

  return (
    <>
      <h1>{translate("not-found.title")}</h1>
      <p>{translate("not-found.content")}</p>
    </>
  );
});
