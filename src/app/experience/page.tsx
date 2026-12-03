import type { Metadata } from "next";
import Link from "next/link";
import { experiences, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Subhangi Burnwal as an Associate Full Stack Developer at Liquidlab Infosystems.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        Professional Experience
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
        Work &amp; Contributions
      </h1>

      <div className="mt-10 space-y-8">
        {experiences.map((exp) => (
          <article
            key={`${exp.company}-${exp.role}`}
            className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-2 border-b border-zinc-800 pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-zinc-100">
                  {exp.role}
                </h2>
                <p className="mt-1 text-sm font-medium text-emerald-400">
                  {exp.company} • {exp.location}
                </p>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                {exp.period}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              {exp.summary}
            </p>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Responsibilities &amp; Contributions
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              {exp.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Education */}
      <section className="mt-12 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6">
        <h2 className="text-base font-semibold text-zinc-100">Education</h2>
        <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
          <p className="text-sm text-zinc-300">{profile.education.degree}</p>
          <span className="font-mono text-xs text-emerald-400">
            Graduated: {profile.education.graduated}
          </span>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/projects"
          className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          View Featured Projects
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-800"
        >
          Let&apos;s Connect
        </Link>
      </div>
    </div>
  );
}
