import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { useLangFromRoute, getLocalizedRoute } from "~/i18n";

export const Header = component$(() => {
  const lang = useLangFromRoute();
  return (
    <header>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link href={getLocalizedRoute(lang, "home")}>Trang chủ</Link>
        <Link href={getLocalizedRoute(lang, "about")}>Giới thiệu</Link>
        {/* <Link href={getLocalizedRoute(lang, "projects")}>Các dự án</Link> */}
        {/* <Link href={getLocalizedRoute(lang, "summary")}>Bản tóm tắt</Link> */}
        <Link href={getLocalizedRoute(lang, "stories")}>Đọc truyện</Link>
      </nav>
    </header>
  );
});
