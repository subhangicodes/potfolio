import type { Metadata } from "next";
import { experiences, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Subhangi Burnwal as an Associate Full Stack Developer at Liquidlab Infosystems.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Professional Experience
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Work &amp; Contributions
      </h1>

      <div className="mt-10 space-y-8">
        {experiences.map((exp) => (
          <article
            key={`${exp.company}-${exp.role}`}
            className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-gray-200 dark:border-white/10 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                {exp.logo && (
                  <div className="shrink-0 rounded-lg bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {exp.role}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {exp.company} • {exp.location}
                  </p>
                  {exp.address && (
                    <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">{exp.address}</p>
                  )}
                </div>
              </div>
              <span className="shrink-0 font-mono text-xs text-gray-600 dark:text-gray-400">
                {exp.period}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {exp.summary}
            </p>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
              Responsibilities &amp; Contributions
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {exp.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Education */}
      <section className="mt-12 space-y-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">Education</h2>
        {profile.education.map((edu) => (
          <div
            key={edu.degree}
            className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                {edu.logo && (
                  <div className="shrink-0 rounded-lg bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {edu.degree}
                  </p>
                  {edu.website ? (
                    <a
                      href={edu.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {edu.institution} ↗
                    </a>
                  ) : (
                    <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {edu.institution}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">{edu.address}</p>
                </div>
              </div>

              <div className="shrink-0 sm:text-right">
                <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {edu.period}
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-gray-800 dark:text-gray-200">
                  {edu.score}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
