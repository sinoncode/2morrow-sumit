import Image from "next/image";
import Link from "next/link";

type Cta = { label: string; href: string };

export function PillarHero({
  logo,
  eyebrow,
  title,
  accent,
  text,
  primary,
  secondary,
  image,
  imageAlt,
  imageFit = "cover",
  badges = [],
}: {
  logo?: { src: string; w: number; h: number; alt: string };
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  primary: Cta;
  secondary?: Cta;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  badges?: string[];
}) {
  return (
    <section className="pl-hero" id="top">
      <div className="container pl-hero-in">
        <div className="pl-hero-copy">
          {logo && <Image className={`pl-hero-logo${logo.w / logo.h < 5 ? " pl-hero-logo-tall" : ""}`} src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} priority />}
          <p className="eyebrow">{eyebrow}</p>
          <h1>
            {title} {accent && <em>{accent}</em>}
          </h1>
          <p className="pl-hero-text">{text}</p>
          <div className="hero-actions">
            <Link href={primary.href} className="btn btn-solid btn-lg">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn btn-outline btn-lg">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
        <div className={`pl-hero-media pl-fit-${imageFit}`}>
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
          {badges.map((b, i) => (
            <span key={b} className={`pl-badge pl-badge-${i}`}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
