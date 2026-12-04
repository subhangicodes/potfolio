import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import TechBadge from "@/components/TechBadge";
import {
  experiences,
  profile,
  projects,
  skillCategories,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Soft Hero Accent Glow (~15% opacity, Indigo + Pink) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 to-pink-500/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        {/* 1. HERO SECTION */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              {profile.title} • {profile.location}
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              {profile.name} — Building{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
                Scalable
              </span>{" "}
              Web Products.
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              {profile.hero.subheadline}
            </p>

            {/* Above-the-fold CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={profile.resumeUrl}
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-90"
              >
                Download Resume
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Right: Organic Blob Portrait */}
          <div className="flex flex-col items-center">
            <div className="relative p-1.5">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/40 to-pink-500/40 blur-xl"
              />
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-indigo-400/50 bg-white shadow-2xl dark:border-indigo-400/40 sm:h-72 sm:w-72">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
              {profile.name}
            </p>
            <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
              {profile.title}
            </p>
          </div>
        </section>

        {/* 2. FEATURED PROJECTS (Top 3 Bento Grid) */}
        <section className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-gray-200 pb-4 dark:border-white/10">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Selected Work
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                All Projects →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {projects.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 0.08}
                className={idx === 0 ? "md:col-span-2" : ""}
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-500/40">
                  <div>
                    {/* Screenshot or Lightweight UI Preview Banner */}
                    {project.image ? (
                      <div className="mb-5 overflow-hidden rounded-xl border border-gray-200/80 bg-gray-100/80 dark:border-white/10 dark:bg-[#080B13]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-44 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="mb-5 flex h-44 flex-col justify-between rounded-xl border border-gray-200/80 bg-gray-100/80 p-4 dark:border-white/10 dark:bg-[#080B13]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-gray-400/60 dark:bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-gray-400/60 dark:bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-gray-400/60 dark:bg-white/20" />
                          </div>
                          <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                            {project.category}
                          </span>
                        </div>
                        <div>
                          <p className="font-mono text-xs text-gray-500 dark:text-gray-400">
                            {project.role}
                          </p>
                          {project.result && (
                            <p className="mt-1 inline-block rounded bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                              {project.result}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="text-xl font-semibold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {project.problem}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <TechBadge key={tech} name={tech} />
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-4 border-t border-gray-200 pt-4 text-xs font-medium dark:border-white/10">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Case Study →
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        >
                          Live Demo ↗
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3. EXPERIENCE */}
        <section className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-gray-200 pb-4 dark:border-white/10">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Career
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Experience
                </h2>
              </div>
              <Link
                href="/experience"
                className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                Full Details →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 space-y-6">
            {experiences.map((exp) => (
              <Reveal key={`${exp.company}-${exp.role}`}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      {exp.logo && (
                        <div className="shrink-0 rounded-lg bg-white p-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className="h-7 w-auto object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                          {exp.company} • {exp.location}
                        </p>
                        {exp.address && (
                          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            {exp.address}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-gray-500 dark:text-gray-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {exp.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. SKILLS (Concise, scannable, no percentage bars) */}
        <section className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-gray-200 pb-4 dark:border-white/10">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Tech Stack
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Skills
                </h2>
              </div>
              <Link
                href="/skills"
                className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                All Skills →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {skillCategories.map((category, idx) => (
              <Reveal key={category.title} delay={idx * 0.05}>
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <TechBadge key={item} name={item} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. CONTACT */}
        <section className="mt-24">
          <Reveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-white/10 dark:bg-white/[0.03] sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Contact
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                    {profile.contact.headline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {profile.contact.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="shrink-0 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-90"
                  >
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
