import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function TownView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="town"
      className={`${s.section} ${s["town-section"]} ${s.feature}`}
      aria-labelledby="town-heading"
    >
      <div className={s["editorial-copy"]}>
        <SectionHeading id="town" title={dict.townView.heading} kicker="Takayu Street" />
        <div className={s.copy}>
          {dict.townView.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <Photo name="town-window-view" alt={dict.townView.photoAlt} className={s["town-image"]} />
    </section>
  );
}
