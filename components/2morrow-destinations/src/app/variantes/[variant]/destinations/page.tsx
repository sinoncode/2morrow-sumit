import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPage } from "@/components/HubPage";
import { VariantShell } from "@/components/VariantShell";
import { VARIANTS, VARIANT_IDS, isVariant } from "@/data/variants";

type Props = { params: Promise<{ variant: string }> };

export function generateStaticParams() {
  return VARIANT_IDS.filter((v) => v !== "a").map((variant) => ({ variant }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { variant } = await params;
  return isVariant(variant) ? { title: `Destinations · Variante ${VARIANTS[variant].name}` } : {};
}

export default async function Page({ params }: Props) {
  const { variant } = await params;
  if (!isVariant(variant)) notFound();
  return (
    <VariantShell variant={variant}>
      <HubPage variant={variant} />
    </VariantShell>
  );
}
