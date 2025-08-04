import { component$ } from "@builder.io/qwik";

import { useTranslation, type Lang } from "~/i18n";

export const StoriesPage = component$(({ lang }: { lang: Lang }) => {
  const { translate } = useTranslation(lang);

  return (
    <>
      <h1>{translate("stories.title")}</h1>
      <p>{translate("stories.content")}</p>
    </>
  );
});
