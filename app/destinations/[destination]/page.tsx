import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryPage } from "@destinations/components/CountryPage";
import "@destinations/app/globals.css";
import { DESTINATIONS, getDestination } from "@destinations/data/destinations";

type Props = {
  params: Promise<{ destination: string }>;
};

export function generateStaticParams() {
  return DESTINATIONS.map((destination) => ({ destination: destination.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = getDestination((await params).destination);
  return destination
    ? {
        title: `Vivre et acheter en ${destination.name}`,
        description: destination.tagline,
      }
    : {};
}

export default async function DestinationPage({ params }: Props) {
  const { destination: slug } = await params;
  const destination = getDestination(slug);

  if (!destination) notFound();

  return (
    <div className="theme destination-standalone" data-variant="a">
      <CountryPage variant="a" d={destination} />
    </div>
  );
}
