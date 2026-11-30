import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function Architecture({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="architecture"
      className={`${s.section} ${s["architecture-section"]} ${s.feature}`}
      aria-labelledby="architecture-heading"
    >
      <div className={`${s.gallery} ${s["architecture-gallery"]}`}>
        <Photo name="staircase" alt={dict.architecture.photoAltStaircase} className={s.first} />
        <Photo name="corridor-painting" alt={dict.architecture.photoAltCorridor} className={s.second} />
      </div>
      <div className={s["editorial-copy"]}>
        <SectionHeading id="architecture" title={dict.architecture.heading} kicker="Building & Time" />
        <div className={s.copy}>
          {dict.architecture.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
