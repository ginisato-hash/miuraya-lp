import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import s from "@/styles/design.module.scss";

export default function Philosophy({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="philosophy"
      className={`${s.section} ${s["philosophy-section"]}`}
      aria-labelledby="philosophy-heading"
    >
      <div className={s["philosophy-composition"]}>
        <div className={s["philosophy-heading"]}>
          <span className={s.eyebrow}>{dict.philosophy.label}</span>
          <h2 id="philosophy-heading">
            {dict.philosophy.headingLines[0]}
            <br />
            {dict.philosophy.headingLines[1]}
          </h2>
        </div>
        <div className={s.copy}>
          <p>{dict.philosophy.lead}</p>
        </div>
      </div>
    </section>
  );
}
