import type { Metadata } from "next";
import Link from "next/link";
import TechBadge from "@/components/TechBadge";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects and case studies by Subhangi Burnwal across SaaS, AI interfaces, learning platforms, and corporate websites.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Projects
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Featured Work &amp; Case Studies
      </h1>
      <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-400">
        A collection of full stack applications, frontend interfaces, and web
        platforms I have contributed to. Click any project to view its detailed
        case study.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 transition-all hover:border-indigo-500/40 hover:bg-gray-50 dark:hover:bg-white/[0.06]"
          >
            <div>
              {project.image && (
                <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 dark:border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-44 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {project.category}
                </span>
                <span className="text-xs text-gray-900 dark:text-white0">{project.role}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-gray-900 dark:text-white transition-colors group-hover:text-indigo-600 dark:text-indigo-300">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {project.overview}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-gray-200 dark:border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
                {project.technologies.length > 4 && (
                  <span className="rounded-md bg-gray-100 dark:bg-white/5 px-2 py-1 font-mono text-xs text-gray-600 dark:text-gray-400">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
              <span className="shrink-0 text-xs font-medium text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
