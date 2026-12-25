import Image from "next/image";
import { VALUES } from "@/data/pillars";

/** "Born in Switzerland. Built for the world." closing band with the Swiss DNA logo. */
export function ValuesBand() {
  return (
    <section className="pl-band">
      <div className="container pl-band-in">
        <Image src="/images/pillars/logo-swiss-dna-globe.png" alt="2Morrow real estate – Born in Switzerland. Built for the world." width={836} height={270} className="pl-band-logo" />
        <div>
          <p className="pl-band-title">Real Estate. Digital. Human Capital.</p>
          <p className="pl-band-sub">Three pillars. One vision. Beyond borders.</p>
          <ul className="pl-values">
            {VALUES.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
