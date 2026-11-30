import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import type { PhotoName } from "@/lib/photos";
import Photo from "@/components/Photo/Photo";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import s from "@/styles/design.module.scss";

const roomPhotos: PhotoName[] = ["room-a", "room-twin", "room-c"];

export default function Rooms({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="rooms"
      className={`${s.section} ${s["rooms-section"]}`}
      aria-labelledby="rooms-heading"
    >
      <div className={s["editorial-copy"]}>
        <SectionHeading id="rooms" title={dict.rooms.heading} kicker="Rooms" />
        <div className={s.copy}>
          <p>{dict.rooms.lead}</p>
        </div>
      </div>
      <div className={s["room-specs"]}>
        {dict.rooms.roomTypes.map((room) => (
          <article key={room.id} className={s["room-spec"]} id={room.id}>
            <h3>{room.title}</h3>
            <dl>
              <div>
                <dt>{room.roomCountLabel}</dt>
                <dd>{room.roomCountValue}</dd>
              </div>
              <div>
                <dt>{room.capacityLabel}</dt>
                <dd>{room.capacityValue}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <div className={`${s.gallery} ${s["room-gallery"]}`}>
        {roomPhotos.map((name, index) => (
          <Photo key={name} name={name} alt={dict.rooms.photoAlt} className={s[`room-${index}`]} />
        ))}
      </div>
      <p className={s.caption}>{dict.rooms.galleryCaption}</p>
    </section>
  );
}
