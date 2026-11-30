import Image from "next/image";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { photoSizes } from "@/lib/photos";
import Logo from "@/components/Logo/Logo";
import s from "@/styles/design.module.scss";

export default function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [width, height] = photoSizes["exterior-street"];

  return (
    <section id="hero" className={s.hero} aria-labelledby="hero-heading">
      <div className={s["hero-image"]}>
        <Image
          src="/images/photos/exterior-street.jpg"
          alt={dict.hero.imageAlt}
          width={width}
          height={height}
          priority
        />
      </div>
      <div className={s.veil} aria-hidden="true" />
      <div className={s["hero-emblem"]}>
        <Logo locale={locale} tone="white" alt="" priority />
      </div>
      <div className={s["hero-title"]}>
        <h1 id="hero-heading">{dict.hero.tagline}</h1>
        <p>{dict.facts.rows[0].value}</p>
      </div>
      <a className={s["scroll-note"]} href="#philosophy">
        {dict.hero.scrollLabel}
        <span aria-hidden="true">⌄</span>
      </a>
      <a className={s.reserve} href="#reservation">
        {dict.header.nav.reservation}
        <small aria-hidden="true">RESERVATION</small>
      </a>
    </section>
  );
}
