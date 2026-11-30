import bathhousesData from "@/data/bathhouses.json";
import type { Bathhouse } from "@/types/bathhouse";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

const bathhouses: Bathhouse[] = bathhousesData;

export default function Onsen({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const isEn = locale === "en";

  return (
    <section
      id="onsen"
      className={`${s.section} ${s["onsen-section"]} ${s.feature}`}
      aria-labelledby="onsen-heading"
    >
      <div className={s["editorial-copy"]}>
        <SectionHeading id="onsen" title={dict.onsen.heading} kicker="Bathing" />
        <div className={s.copy}>
          <p className={s.warning}>{dict.onsen.emphasis}</p>
          <p className={s.voucher}>{dict.onsen.voucher}</p>
          <p>{dict.onsen.intro}</p>
          <ul className={s["bath-list"]}>
            {bathhouses.map((bathhouse) => (
              <li key={bathhouse.id}>
                {isEn ? bathhouse.nameEn : bathhouse.name}
                {bathhouse.adjacentToMiuraya ? (
                  <>
                    {" "}
                    <span>{dict.onsen.adjacentNote}</span>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <div className={`${s.gallery} ${s["bath-gallery"]}`}>
          <Photo name="bath-outdoor" alt={dict.onsen.photoAltOutdoor} className={s.first} />
          <Photo name="bath-indoor" alt={dict.onsen.photoAltIndoor} className={s.second} />
        </div>
        <p className={s.caption}>{dict.onsen.caption}</p>
      </div>
      <p className={`${s.caption} ${s.caution}`}>{dict.onsen.caution}</p>
    </section>
  );
}
