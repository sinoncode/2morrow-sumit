import type { ReactNode } from "react";

export type AccordionItem = { title: string; meta?: string; body: ReactNode; icon?: string };

/**
 * Simple accordion: only the titles are visible, a tap opens the details.
 * Built on <details>, so it works without JavaScript; `group` makes it one-open-at-a-time.
 */
export function Accordion({ items, group, openFirst = false, columns = 1 }: { items: AccordionItem[]; group: string; openFirst?: boolean; columns?: 1 | 2 }) {
  return (
    <div className={`pl-acc${columns === 2 ? " pl-acc-2" : ""}`} data-motion>
      {items.map((it, i) => (
        <details key={it.title} name={group} open={openFirst && i === 0}>
          <summary>
            {it.icon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.icon} alt="" width={48} height={40} className="pl-acc-icon" />
            )}
            <span className="pl-acc-title">{it.title}</span>
            {it.meta && <span className="pl-acc-meta">{it.meta}</span>}
            <span className="pl-acc-chev" aria-hidden="true" />
          </summary>
          <div className="pl-acc-body">{it.body}</div>
        </details>
      ))}
    </div>
  );
}
