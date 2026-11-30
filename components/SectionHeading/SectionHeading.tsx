import s from "@/styles/design.module.scss";

// kicker は装飾用の英字ラベル（承認デザインの一部）。支援技術には読み上げさせない。
export default function SectionHeading({
  id,
  title,
  kicker,
}: {
  id: string;
  title: string;
  kicker: string;
}) {
  return (
    <div className={s.heading}>
      <span className={s.eyebrow} aria-hidden="true">
        {kicker}
      </span>
      <h2 id={`${id}-heading`}>{title}</h2>
    </div>
  );
}
