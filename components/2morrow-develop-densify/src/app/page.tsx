import { redirect } from "next/navigation";

/** This package holds only the Develop or densify page. */
export default function Home() {
  redirect("/real-estate/develop-densify");
}
