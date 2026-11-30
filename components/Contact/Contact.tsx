import site from "@/data/site.json";
import type { SiteInfo } from "@/types/site";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import EmailCopyButton from "@/components/EmailCopyButton/EmailCopyButton";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

const siteInfo: SiteInfo = site;

export default function Contact({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const mailBody = dict.contact.mailBodyLines.join("\n");
  const mailtoHref = `mailto:${siteInfo.contactEmail}?subject=${encodeURIComponent(
    dict.contact.mailSubject,
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <section
      id="contact"
      className={`${s.section} ${s["contact-section"]}`}
      aria-labelledby="contact-heading"
    >
      <SectionHeading id="contact" title={dict.contact.heading} kicker="Contact" />
      <div className={s.copy}>
        <p>{dict.contact.lead}</p>
      </div>
      <div className={s["contact-actions"]}>
        <a className={s.button} href={mailtoHref}>
          {dict.contact.mailButtonLabel}
          <span aria-hidden="true" className={s.arrow}>
            ↗
          </span>
        </a>
        <p>{siteInfo.contactEmail}</p>
        <EmailCopyButton
          email={siteInfo.contactEmail}
          label={dict.contact.copyButtonLabel}
          copiedLabel={dict.contact.copiedLabel}
        />
      </div>
    </section>
  );
}
