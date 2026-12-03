import type { Metadata } from "next";
import Link from "next/link";
import { skillCategories } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills and technologies used by Subhangi Burnwal across frontend, backend, databases, and deployment.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        Skills &amp; Technologies
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
        Technical Stack &amp; Capabilities
      </h1>
      <p className="mt-4 max-w-2xl text-base text-zinc-400">
        Technologies and tools I use to build responsive user interfaces,
        backend APIs, and full stack web applications.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <section
            key={category.title}
            className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6"
          >
            <h2 className="text-lg font-semibold text-zinc-100">
              {category.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">{category.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/projects"
          className="inline-flex items-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          See Skills in Action →
        </Link>
      </div>
    </div>
  );
}
