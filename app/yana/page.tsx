import type { Metadata } from "next";
import { Fredoka, Lobster } from "next/font/google";
import Link from "next/link";
import { Illustration } from "./illustration";

const script = Lobster({ subsets: ["latin"], weight: "400" });
const cute = Fredoka({ subsets: ["latin"], weight: "600" });

export const metadata: Metadata = {
  title: "Merry Christmas, Yana",
  description: "A little Christmas surprise for Yana.",
  robots: { index: false, follow: false },
};

const links = [
  { href: "/yana/letter", label: "Your letter", icon: "💌" },
  { href: "/yana/calculator", label: "Your calculator", icon: "🧮" },
  { href: "/yana/gift", label: "Your gift", icon: "🎁" },
];

const flakes = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: `${0.6 + (i % 4) * 0.3}rem`,
  delay: `-${(i * 1.3) % 14}s`,
  duration: `${11 + (i % 5) * 2}s`,
}));

export default function YanaPage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-[radial-gradient(ellipse_at_70%_50%,#c0286a_0%,#9d174d_55%,#831843_100%)] text-pink-50">
      <style>{`
        @keyframes snow { to { transform: translateY(110vh) rotate(360deg); } }
        .flake { animation: snow linear infinite; }
        @keyframes wiggle { 25% { transform: rotate(-14deg) scale(1.15); } 75% { transform: rotate(14deg) scale(1.15); } }
        .cute:hover .wiggle, .cute:focus-visible .wiggle { animation: wiggle .5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .flake { display: none; }
          .cute .wiggle { animation: none !important; }
        }
      `}</style>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        {flakes.map((flake, i) => (
          <span
            key={i}
            className="flake absolute -top-8 text-pink-200/60"
            style={{
              left: flake.left,
              fontSize: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-8 px-6 py-12 lg:grid-cols-2">
        <section className="text-center lg:text-left">
          <p className="text-xl font-bold text-amber-300 sm:text-2xl">
            Wishing you a
          </p>
          <h1 className={`${script.className} mt-2 text-6xl leading-tight text-[#fff1d6] sm:text-7xl`}>
            Merry Christmas, <span className="text-pink-300">Yana</span>
          </h1>
          <p className="mt-2 text-xl font-bold text-amber-300 sm:text-2xl">
            And a Happy New Year
          </p>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-pink-100 lg:mx-0">
            I made you a little something, my love. Open your gifts one by one.
          </p>

          <div className={`${cute.className} mt-10 flex flex-wrap justify-center gap-x-3 gap-y-6 lg:justify-start`}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cute relative flex items-center gap-2 whitespace-nowrap rounded-full border-4 border-white bg-pink-300 py-1.5 pr-4 pl-1.5 text-base text-pink-900 shadow-[0_6px_0_#f472b6,0_12px_20px_rgba(80,7,36,0.4)] transition hover:-translate-y-1 hover:bg-pink-200 focus-visible:outline-4 focus-visible:outline-amber-300 active:translate-y-1 active:shadow-[0_2px_0_#f472b6]"
              >
                <span aria-hidden className="wiggle flex size-8 items-center justify-center rounded-full bg-white text-base">
                  {link.icon}
                </span>
                {link.label}
                <span aria-hidden className="absolute -top-4 -right-1 rotate-12 text-xl">
                  🎀
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Illustration className="mx-auto h-auto w-full max-w-2xl" />
      </div>
    </main>
  );
}
