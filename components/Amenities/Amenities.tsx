import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

export default function Amenities({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="amenities"
      className={`${s.section} ${s["plain-section"]}`}
      aria-labelledby="amenities-heading"
    >
      <SectionHeading id="amenities" title={dict.amenities.heading} kicker="Amenities" />
      <div className={s.copy}>
        <p>{dict.amenities.lead}</p>
      </div>
    </section>
  );
}
