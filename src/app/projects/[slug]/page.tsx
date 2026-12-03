import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-medium text-zinc-400 transition-colors hover:text-emerald-400"
      >
        ← Back to Projects
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            {project.category}
          </span>
          <span className="text-sm text-zinc-400">Role: {project.role}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-zinc-400">{project.subtitle}</p>
      </div>

      {/* Technologies */}
      <div className="mt-8 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-200"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Overview */}
      <section className="mt-10 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">Overview</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.overview}
        </p>
      </section>

      {/* Key Contributions */}
      <section className="mt-8 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">
          Key Contributions
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
          {project.contributions.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Engineering Focus */}
      <section className="mt-8 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">
          Engineering Focus
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.engineeringFocus}
        </p>
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-8">
        <Link
          href="/projects"
          className="text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
        >
          ← All Projects
        </Link>
        <Link
          href="/contact"
          className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          Discuss This Project
        </Link>
      </div>
    </div>
  );
}
