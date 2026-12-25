import Image from "next/image";
import Link from "next/link";
import { PROPERTY_OPTIONS, type OptionSlug } from "@/data/propertyOptions";

/** The option pages that can lead to a topic, each with a short reason. */
export function TopicRoutes({ routes }: { routes: { option: OptionSlug; text: string }[] }) {
  return (
    <ul className="topic-routes">
      {routes.map((r) => {
        const o = PROPERTY_OPTIONS.find((p) => p.slug === r.option)!;
        return (
          <li key={o.slug}>
            <Link href={o.href}>
              <div className="topic-route-media">
                <Image src={o.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
              </div>
              <div className="topic-route-body">
                <span className="topic-card-n">Option {o.n}</span>
                <h3>{o.title}</h3>
                <p>{r.text}</p>
                <span className="topic-card-more">See {o.title} →</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
