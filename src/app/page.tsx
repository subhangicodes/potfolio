import Link from "next/link";
import {
  engineeringHighlights,
  profile,
  projects,
} from "@/data/portfolio";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Hero Section */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {profile.title} • {profile.location}
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
          {profile.hero.headline}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-zinc-300">
          {profile.hero.subheadline}
        </p>
        <p className="mt-3 text-base leading-relaxed text-zinc-400">
          {profile.hero.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900/60 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
          >
            Let&apos;s Connect
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {profile.hero.highlights.map((item) => (
            <span
              key={item}
              className="rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mt-24">
        <div className="flex items-end justify-between gap-4 border-b border-zinc-800/80 pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              Featured Projects
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Selected SaaS, AI product, learning platform, and corporate web work.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            All Projects →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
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
                <h3 className="mt-3 text-xl font-semibold text-zinc-100 transition-colors group-hover:text-emerald-300">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {project.overview}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-800/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="mt-24">
        <div className="border-b border-zinc-800/80 pb-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
            Engineering Highlights
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Core areas of focus across frontend, backend, and database workflows.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringHighlights.map((highlight) => (
            <div
              key={highlight.title}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5"
            >
              <h3 className="text-base font-semibold text-zinc-100">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-24 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-zinc-100">
              {profile.contact.headline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {profile.contact.description}
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
