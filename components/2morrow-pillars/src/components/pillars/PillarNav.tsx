import Link from "next/link";
import { PILLAR_NAV } from "@/data/pillars";

/** Sticky sub-navigation linking the six pillar pages together. */
export function PillarNav({ active }: { active: string }) {
  return (
    <nav className="pl-subnav" aria-label="2Morrow pillars">
      <div className="container pl-subnav-in">
        {PILLAR_NAV.map((item) => (
          <Link key={item.href} href={item.href} className={item.href === active ? "on" : undefined} aria-current={item.href === active ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
