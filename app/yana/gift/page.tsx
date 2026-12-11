import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Yana's 3rd gift",
  description: "A note about your 3rd gift.",
  robots: { index: false, follow: false },
};

export default function GiftPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#fff1f5,#fbcfe8)] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl shadow-pink-900/20">
        <p aria-hidden className="text-5xl">
          🎁
        </p>
        <h1 className="mt-4 text-3xl font-bold text-rose-600">
          Your 3rd gift
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-rose-900">
          Psst… go ask Jolo, &ldquo;Where is my gift?&rdquo; 💗
        </p>
      </div>
      <Link
        href="/yana"
        className="mt-8 text-rose-800 underline underline-offset-4"
      >
        Back
      </Link>
    </main>
  );
}
