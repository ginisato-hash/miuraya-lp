import Image from "next/image";
import { photoSizes } from "@/lib/photos";
import type { PhotoName } from "@/lib/photos";
import s from "@/styles/design.module.scss";

export default function Photo({
  name,
  alt,
  className,
  caption,
}: {
  name: PhotoName;
  alt: string;
  className?: string;
  caption?: string;
}) {
  const [width, height] = photoSizes[name];

  return (
    <figure className={[s.photo, className].filter(Boolean).join(" ")}>
      <Image src={`/images/photos/${name}.jpg`} alt={alt} width={width} height={height} />
      {caption ? <figcaption className={s.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
