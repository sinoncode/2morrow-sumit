import { redirect } from "next/navigation";

/** This package holds only the Renting out page. */
export default function Home() {
  redirect("/real-estate/renting-out");
}
