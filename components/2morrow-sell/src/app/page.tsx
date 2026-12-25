import { redirect } from "next/navigation";

/** This package holds only the Sell page. */
export default function Home() {
  redirect("/real-estate/sell");
}
