import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function StayStyle({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="stay-style"
      className={`${s.section} ${s["stay-section"]}`}
      aria-labelledby="stay-style-heading"
    >
      <SectionHeading id="stay-style" title={dict.stayStyle.heading} kicker="How to stay" />
      <div className={s.copy}>
        <p>{dict.stayStyle.lead}</p>
      </div>
      <ol className={s["stay-steps"]}>
        {dict.stayStyle.steps.map((step) => (
          <li key={step.id} id={step.id}>
            <span className={s["step-number"]} aria-hidden="true">
              {step.number}
            </span>
            <h3>{step.heading}</h3>
            {step.body?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}
