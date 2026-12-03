import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects and case studies by Subhangi Burnwal across SaaS, AI interfaces, learning platforms, and corporate websites.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        Projects
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
        Featured Work &amp; Case Studies
      </h1>
      <p className="mt-4 max-w-2xl text-base text-zinc-400">
        A collection of full stack applications, frontend interfaces, and web
        platforms I have contributed to. Click any project to view its detailed
        case study.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-all hover:border-emerald-500/40 hover:bg-zinc-900/80"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-emerald-400">
                  {project.category}
                </span>
                <span className="text-xs text-zinc-500">{project.role}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-zinc-100 transition-colors group-hover:text-emerald-300">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.overview}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-zinc-800/70 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-800/80 px-2 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="rounded-md bg-zinc-800/50 px-2 py-1 font-mono text-xs text-zinc-400">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
              <span className="shrink-0 text-xs font-medium text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
