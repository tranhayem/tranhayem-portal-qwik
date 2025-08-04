import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";

export const Header = component$(() => {
  return (
    <header>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link href="">Trang chủ</Link>
        <Link href="">Giới thiệu</Link>
        <Link href="">Các dự án</Link>
        <Link href="">Bản tóm tắt</Link>
        <Link href="">Đọc truyện</Link>
      </nav>
    </header>
  );
});
