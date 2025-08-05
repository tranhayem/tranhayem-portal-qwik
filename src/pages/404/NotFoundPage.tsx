import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { getTranslation, type Lang } from "~/i18n";

export const NotFoundPage = component$<{ lang: Lang }>(({ lang }) => {
  return (
    <div class="container mx-auto px-4 py-8 text-center">
      <h1 class="text-4xl font-bold mb-4">
        {getTranslation(lang, "not-found.title")}
      </h1>
      <p class="text-lg text-muted-foreground mb-8">
        {getTranslation(lang, "not-found.content")}
      </p>

      <div class="space-x-4">
        <Link
          href={`/${lang}`}
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90"
        >
          {getTranslation(lang, "not-found.actions.goHome")}
        </Link>
        <button
          onClick$={() => history.back()}
          class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          {getTranslation(lang, "not-found.actions.goBack")}
        </button>
      </div>
    </div>
  );
});
