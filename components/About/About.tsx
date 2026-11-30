import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function About({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="about"
      className={`${s.section} ${s["about-section"]}`}
      aria-labelledby="about-heading"
    >
      <div className={s["about-copy"]}>
        <SectionHeading id="about" title={dict.about.heading} kicker="ABOUT" />
        <div className={s.copy}>
          <p>{dict.about.body}</p>
        </div>
      </div>
    </section>
  );
}
