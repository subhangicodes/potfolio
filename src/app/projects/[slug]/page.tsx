import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TechBadge from "@/components/TechBadge";
import { projects } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.overview,
  };
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors hover:text-indigo-600 dark:text-indigo-400"
      >
        ← Back to Projects
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-600 dark:text-indigo-300">
            {project.category}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">Role: {project.role}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-gray-600 dark:text-gray-400">{project.subtitle}</p>
      </div>

      {/* Technologies & Live Links */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Visit Live Site ↗
            </a>
          )}
          {project.secondaryLiveUrl && (
            <a
              href={project.secondaryLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-300 dark:border-white/15 px-4 py-2 text-xs font-semibold text-gray-800 dark:text-gray-200 transition-colors hover:bg-gray-100 dark:hover:bg-white/10"
            >
              Visit Website ↗
            </a>
          )}
        </div>
      </div>

      {/* Screenshots */}
      {project.image && (
        <div className={`mt-8 grid gap-4 ${project.secondaryImage ? "sm:grid-cols-2" : ""}`}>
          <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full object-cover object-top"
            />
          </div>
          {project.secondaryImage && (
            <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.secondaryImage}
                alt={`${project.title} preview`}
                className="w-full object-cover object-top"
              />
            </div>
          )}
        </div>
      )}

      {/* Overview */}
      <section className="mt-10 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Overview</h2>
        <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {project.overview}
        </p>
      </section>

      {/* Key Contributions */}
      <section className="mt-8 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Key Contributions
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {project.contributions.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Engineering Focus */}
      <section className="mt-8 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Engineering Focus
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {project.engineeringFocus}
        </p>
      </section>
    </>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Suspense
        fallback={
          <div className="animate-pulse space-y-6">
            <div className="h-4 w-32 rounded bg-zinc-800" />
            <div className="h-10 w-2/3 rounded bg-zinc-800" />
            <div className="h-64 w-full rounded-xl bg-zinc-800/60" />
          </div>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    </div>
  );
}
