import { component$, Slot } from "@builder.io/qwik";

import { Footer } from "~/components/common/footer/Footer";
import { Header } from "~/components/common/header/Header";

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
