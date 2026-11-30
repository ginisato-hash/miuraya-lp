import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import s from "@/styles/design.module.scss";

// 日本語版は漢字ロゴ部分のみ（クロップ表示）、英語版は日英併記ロゴ（全体表示）。
// SVG本体は改変せず、CSS（.logo-mark / .logo-full）の表示領域だけで切り替える。
export default function Logo({
  locale,
  tone,
  alt,
  className,
  priority,
}: {
  locale: Locale;
  tone: "white" | "dark";
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const isEn = locale === "en";
  const src = `/images/logo/miuraya-logo-${tone}-${isEn ? "full" : "mark"}.svg`;
  const wrap = [s.logo, isEn ? s["logo-full"] : s["logo-mark"], className].filter(Boolean).join(" ");

  return (
    <span className={wrap}>
      <Image src={src} alt={alt} width={1123} height={794} priority={priority} />
    </span>
  );
}
