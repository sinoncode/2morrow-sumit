import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryPage } from "@/components/CountryPage";
import { VariantShell } from "@/components/VariantShell";
import { DESTINATIONS, getDestination } from "@/data/destinations";
import { VARIANT_IDS, isVariant } from "@/data/variants";

type Props = { params: Promise<{ variant: string; slug: string }> };

export function generateStaticParams() {
  return VARIANT_IDS.filter((v) => v !== "a").flatMap((variant) => DESTINATIONS.map((d) => ({ variant, slug: d.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).slug);
  return d ? { title: `Vivre et acheter en ${d.name}`, description: d.tagline } : {};
}

export default async function Page({ params }: Props) {
  const { variant, slug } = await params;
  const d = getDestination(slug);
  if (!isVariant(variant) || !d) notFound();
  return (
    <VariantShell variant={variant} slug={d.slug}>
      <CountryPage variant={variant} d={d} />
    </VariantShell>
  );
}
