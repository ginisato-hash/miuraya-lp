import site from "@/data/site.json";
import type { SiteInfo } from "@/types/site";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Logo from "@/components/Logo/Logo";
import s from "@/styles/design.module.scss";

const siteInfo: SiteInfo = site;

export default function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const isEn = locale === "en";

  const prefecture = isEn ? siteInfo.prefectureEn : siteInfo.prefecture;
  const addressLine = isEn ? siteInfo.addressLineEn : siteInfo.addressLine;
  const operator = isEn ? siteInfo.operatorEn : siteInfo.operator;

  return (
    <footer aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        {dict.footer.footerHeading}
      </h2>
      <div className={s["footer-brand"]}>
        <Logo locale={locale} tone="white" alt={isEn ? siteInfo.nameEnFull : siteInfo.name} />
        <p>{dict.hero.tagline}</p>
      </div>
      <div className={s["footer-address"]}>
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
        <p>
          {dict.footer.operatorLabel}
          {operator}
        </p>
        <a href={`mailto:${siteInfo.contactEmail}`}>{siteInfo.contactEmail}</a>
      </div>
      <div className={s["footer-links"]}>
        <a href="#contact">{dict.header.contactLabel}</a>
        <a href="#reservation">{dict.header.nav.reservation}</a>
        <a href="#hero">{dict.footer.topLinkLabel} ↑</a>
      </div>
    </footer>
  );
}
