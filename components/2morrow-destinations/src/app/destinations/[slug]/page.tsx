import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryPage } from "@/components/CountryPage";
import { VariantShell } from "@/components/VariantShell";
import { DESTINATIONS, getDestination } from "@/data/destinations";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).slug);
  return d ? { title: `Vivre et acheter en ${d.name}`, description: d.tagline } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();
  return (
    <VariantShell variant="a" slug={d.slug}>
      <CountryPage variant="a" d={d} />
    </VariantShell>
  );
}
