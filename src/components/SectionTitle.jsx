export default function SectionTitle({ label, title, description }) {
  return (
    <div className="section-title">
      <span className="overline">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
