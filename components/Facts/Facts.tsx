import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function Facts({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="facts"
      className={`${s.section} ${s["facts-section"]}`}
      aria-labelledby="facts-heading"
    >
      <SectionHeading id="facts" title={dict.facts.heading} kicker="AT A GLANCE" />
      <dl className={s.facts}>
        {dict.facts.rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
