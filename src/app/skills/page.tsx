import type { Metadata } from "next";
import TechBadge from "@/components/TechBadge";
import { skillCategories } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills and technologies used by Subhangi Burnwal across frontend, backend, databases, and deployment.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Skills &amp; Technologies
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Technical Stack &amp; Capabilities
      </h1>
      <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-400">
        Technologies and tools I use to build responsive user interfaces,
        backend APIs, and full stack web applications.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <section
            key={category.title}
            className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {category.title}
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
