import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function CommonSpace({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="common-space"
      className={`${s.section} ${s["common-section"]} ${s.feature}`}
      aria-labelledby="common-space-heading"
    >
      <div className={s["common-media"]}>
        <Photo
          name="lounge-02"
          alt={dict.commonSpace.photoAlt}
          className={s["common-main"]}
          caption={dict.commonSpace.caption}
        />
        <div className={`${s.gallery} ${s["facility-gallery"]}`}>
          <Photo name="shared-shower" alt={dict.commonSpace.showerAlt} caption={dict.commonSpace.showerLabel} />
          <Photo name="shared-toilet" alt={dict.commonSpace.toiletAlt} caption={dict.commonSpace.toiletLabel} />
        </div>
      </div>
      <div className={s["editorial-copy"]}>
        <SectionHeading id="common-space" title={dict.commonSpace.heading} kicker="Shared spaces" />
        <div className={s.copy}>
          {dict.commonSpace.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
