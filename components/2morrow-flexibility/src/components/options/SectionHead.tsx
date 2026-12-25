export function SectionHead({ n, title, lead }: { n: string; title: string; lead?: string }) {
  return (
    <div className="section-head opt-head">
      <p className="eyebrow">
        <span className="opt-n">{n}</span> {title}
      </p>
      {lead && <h2>{lead}</h2>}
    </div>
  );
}
