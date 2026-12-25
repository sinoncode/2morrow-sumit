import Image from "next/image";
import Link from "next/link";
import { TOPICS, type TopicSlug } from "@/data/topics";

/** Cards linking to the five topic pages. `current` is highlighted. */
export function TopicNav({ current }: { current?: TopicSlug }) {
  return (
    <ul className="topic-cards">
      {TOPICS.map((t) => (
        <li key={t.slug} className={t.slug === current ? "is-current" : undefined}>
          <Link href={t.href} aria-current={t.slug === current ? "page" : undefined}>
            <div className="topic-card-media">
              <Image src={t.image} alt="" fill sizes="(max-width: 700px) 100vw, 20vw" />
            </div>
            <div className="topic-card-body">
              <span className="topic-card-n">{t.n}</span>
              <h3>{t.title}</h3>
              <p>{t.question}</p>
              <span className="topic-card-more">{t.slug === current ? "You are here" : `Explore ${t.title} →`}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
