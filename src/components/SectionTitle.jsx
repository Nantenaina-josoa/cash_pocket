import Reveal from "./Reveal";
export default function SectionTitle({ label, title, description }) {
  return (
    <Reveal className="section-title">
      <span className="overline">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  );
}
