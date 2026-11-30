import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

const bookingLinks = [
  { key: "jalanLabel", href: "https://www.jalan.net/yad302145/" },
  {
    key: "bookingLabel",
    href: "https://www.booking.com/hotel/jp/japanese-hostel-miuraya.ja.html",
  },
] as const;

export default function Reservation({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="reservation"
      className={`${s.section} ${s["reservation-section"]}`}
      aria-labelledby="reservation-heading"
    >
      <SectionHeading id="reservation" title={dict.reservation.heading} kicker="Reservation" />
      <div className={s.copy}>
        <p>{dict.reservation.lead}</p>
      </div>
      <div className={s["booking-links"]}>
        {bookingLinks.map((link) => (
          <a
            key={link.key}
            className={s.button}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.reservation[link.key]}
            <span aria-hidden="true" className={s.arrow}>
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
