import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function Bar({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="kansoshitsu"
      className={`${s.section} ${s["bar-section"]} ${s.feature}`}
      aria-labelledby="kansoshitsu-heading"
    >
      <div className={s["editorial-copy"]}>
        <SectionHeading id="kansoshitsu" title={dict.bar.heading} kicker="Kansoshitsu" />
        <div className={s.copy}>
          <p>{dict.bar.body}</p>
          <p className={s.season}>{dict.bar.seasonNote}</p>
        </div>
      </div>
      <div className={`${s.gallery} ${s["bar-gallery"]}`}>
        <Photo name="bar-counter" alt={dict.bar.photoAltCounter} className={s.first} />
        <Photo name="bar-cocktail-making" alt={dict.bar.photoAltCocktail} className={s.second} />
      </div>
    </section>
  );
}
