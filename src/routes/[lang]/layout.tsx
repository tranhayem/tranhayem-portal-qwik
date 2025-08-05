import { component$, Slot } from "@builder.io/qwik";
import { routeLoader$, type RequestHandler } from "@builder.io/qwik-city";

import { Footer } from "~/components/common/footer/Footer";
import { Header } from "~/components/common/header/Header";

import { isValidLang, detectLangFromHeaders } from "~/i18n";

export const onRequest: RequestHandler = ({ params, request, redirect }) => {
  const lang = params.lang;

  if (!isValidLang(lang)) {
    const acceptLang = request.headers.get("accept-language") || "";
    const detectedLang = detectLangFromHeaders(acceptLang);
    throw redirect(302, `/${detectedLang}`);
  }
};

export const useLangData = routeLoader$(({ params }) => {
  return {
    lang: params.lang,
  };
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
