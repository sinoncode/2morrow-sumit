import { redirect } from "next/navigation";

/** This package holds only the Keep page. */
export default function Home() {
  redirect("/real-estate/keep");
}
