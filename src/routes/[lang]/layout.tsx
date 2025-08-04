import { component$, Slot } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";

import { Footer } from "~/components/common/footer/Footer";
import { Header } from "~/components/common/header/Header";

import { isValidLang, Lang } from "~/i18n";

export const useLangGuard = routeLoader$(({ params, request, redirect }) => {
  const lang = params.lang;

  if (isValidLang(lang)) {
    return;
  }

  const acceptLang = request.headers.get("accept-language") || "";
  const rawLangs = acceptLang.split(",").map((l) => l.split(";")[0].trim());

  let fallbackLang: string | undefined;

  for (const langCode of rawLangs) {
    const short = langCode.slice(0, 2);
    if (isValidLang(short)) {
      fallbackLang = short;
      break;
    }
  }

  const defaultLang = (fallbackLang ?? "en") as Lang;

  throw redirect(302, `/${defaultLang}`);
});

export default component$(() => {
  return (
    <>
      <Header />

      <main>
        <Slot />
      </main>

      <Footer />
    </>
  );
});
