import type { Metadata } from "next";
import { engineeringHighlights, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Subhangi Burnwal — BCA graduate and Associate Full Stack Developer at Liquidlab Infosystems.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        About Me
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        {profile.about.headline}
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">
        {profile.about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Education */}
      <section className="mt-14 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Education</h2>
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
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                )}
                <div>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">
                    {edu.degree}
                  </p>
                  {edu.website ? (
                    <a
                      href={edu.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {edu.institution} ↗
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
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

      {/* Engineering Highlights */}
      <section className="mt-14">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Engineering Highlights
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {engineeringHighlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
