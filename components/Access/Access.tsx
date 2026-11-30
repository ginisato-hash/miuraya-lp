import site from "@/data/site.json";
import type { SiteInfo } from "@/types/site";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

const siteInfo: SiteInfo = site;

export default function Access({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const isEn = locale === "en";
  const prefecture = isEn ? siteInfo.prefectureEn : siteInfo.prefecture;
  const addressLine = isEn ? siteInfo.addressLineEn : siteInfo.addressLine;

  return (
    <section
      id="access"
      className={`${s.section} ${s["access-section"]} ${s["plain-section"]}`}
      aria-labelledby="access-heading"
    >
      <SectionHeading id="access" title={dict.access.heading} kicker="Access" />
      <div className={s.copy}>
        <p>{dict.access.areaLabel}</p>
        <address>
          {isEn ? siteInfo.nameEn : siteInfo.name}
          <br />
          〒{siteInfo.postalCode}
          <br />
          {isEn ? (
            <>
              {addressLine}
              <br />
              {prefecture}, Japan
            </>
          ) : (
            <>
              {prefecture}
              {addressLine}
            </>
          )}
        </address>
        <p>{dict.access.adjacencyNote}</p>
      </div>
    </section>
  );
}
