"use client";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 sm:pt-18 lg:pt-20">
        {children}
      </main>
      <Footer />
    </>
  );
}
