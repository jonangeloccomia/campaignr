import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "./calculator";

export const metadata: Metadata = {
  title: "Yana's pink calculator",
  description: "A cute pink calculator for Yana.",
  robots: { index: false, follow: false },
};

export default function CalculatorPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#fff1f5,#fbcfe8)] px-4 py-12">
      <Calculator />
      <Link
        href="/yana"
        className="mt-8 text-rose-800 underline underline-offset-4"
      >
        Back
      </Link>
    </main>
  );
}
