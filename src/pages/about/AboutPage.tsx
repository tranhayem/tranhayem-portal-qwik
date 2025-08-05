import { component$ } from "@builder.io/qwik";
import { getTranslation, type Lang } from "~/i18n";

export const AboutPage = component$<{ lang: Lang }>(({ lang }) => {
  return (
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-4">
        {getTranslation(lang, "about.title")}
      </h1>
      <div>
        <p>{getTranslation(lang, "about.content")}</p>
      </div>
    </div>
  );
});
