import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function Precautions({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="precautions"
      className={`${s.section} ${s["precautions-section"]}`}
      aria-labelledby="precautions-heading"
    >
      <SectionHeading id="precautions" title={dict.precautions.heading} kicker="Before your stay" />
      <ol className={s["precaution-list"]}>
        {dict.precautions.items.map((item, index) => (
          <li key={item.id} id={item.id}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.heading}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
