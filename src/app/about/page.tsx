import type { Metadata } from "next";
import Link from "next/link";
import { engineeringHighlights, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Subhangi Burnwal — BCA graduate and Associate Full Stack Developer at Liquidlab Infosystems.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        About Me
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
        {profile.about.headline}
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-300">
        {profile.about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Education */}
      <section className="mt-14 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">Education</h2>
        <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
          <p className="text-base font-medium text-zinc-200">
            {profile.education.degree}
          </p>
          <span className="font-mono text-sm text-emerald-400">
            Graduated: {profile.education.graduated}
          </span>
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="mt-14">
        <h2 className="text-xl font-bold text-zinc-100">
          Engineering Highlights
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {engineeringHighlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5"
            >
              <h3 className="text-sm font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/experience"
          className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          View Experience
        </Link>
        <Link
          href="/projects"
          className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-800"
        >
          Explore Projects
        </Link>
      </div>
    </div>
  );
}
