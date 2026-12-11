import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Link from "next/link";

const handwriting = Caveat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "A letter for Yana",
  description: "A Christmas letter for Yana.",
  robots: { index: false, follow: false },
};

export default function LetterPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-pink-200 bg-[radial-gradient(circle_at_top,#fff1f5,#fbcfe8)] px-4 py-12">
      <div className="relative w-full max-w-2xl">
        {/* second sheet peeking out behind the letter */}
        <div
          aria-hidden
          className="absolute inset-0 rotate-2 rounded-sm bg-pink-100 shadow-lg"
        />

        <article
          className={`${handwriting.className} relative rounded-sm bg-[#fff8f9] pt-18 pr-6 pb-18 pl-14 text-2xl leading-9 text-[#6b2140] shadow-2xl shadow-pink-900/20 sm:pr-12 sm:pl-24 sm:text-[1.7rem]`}
          style={{
            // ruled lines repeat every 2.25rem, the same as leading-9
            backgroundImage:
              "repeating-linear-gradient(transparent 0 calc(2.25rem - 1px), #f9c6d8 calc(2.25rem - 1px) 2.25rem)",
          }}
        >
          {/* washi tape */}
          <div
            aria-hidden
            className="absolute -top-3 left-1/2 h-8 w-32 -translate-x-1/2 -rotate-2 bg-pink-300/70"
          />
          {/* margin line */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-10 w-px bg-rose-300 sm:left-16"
          />

          <h1>Hi my love,</h1>

          <div className="mt-9 space-y-9">
            <p>
              Merry, merry Christmas! How time flies so fast. It&apos;s our 3rd
              Christmas together. We&apos;ve gone from a big group to a small
              group of friends celebrating together, and the best part is that
              we&apos;ve stayed together from the start until now, hekhekhek.
            </p>
            <p>
              For my first gift, here is your most requested pink calculator!
              You can access it online until I can pay for the server,
              hekhekhek.
            </p>
            <p>
              For my second gift, I know you&apos;re sad about the Dunkin&apos;
              Donuts bottle. I tried to find something similar, and I hope you
              like it, hekhekhek.
            </p>
          </div>

          <p className="mt-9 text-right">
            Love Jols. <span aria-hidden>♥</span>
          </p>
        </article>
      </div>

      <Link
        href="/yana"
        className="mt-10 text-rose-800 underline underline-offset-4"
      >
        Back
      </Link>
    </main>
  );
}
