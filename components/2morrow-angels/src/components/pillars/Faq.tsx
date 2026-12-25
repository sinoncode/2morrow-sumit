export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="pl-faq">
      {items.map((it, i) => (
        <details key={it.q} open={i === 0}>
          <summary>{it.q}</summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}
