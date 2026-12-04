import Link from "next/link";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0F19]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{profile.name}</p>
          <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
            {profile.title} • {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-gray-600 dark:text-gray-300">
          <Link href="/projects" className="transition-colors hover:text-gray-900 dark:hover:text-white">
            Projects
          </Link>
          <Link href="/experience" className="transition-colors hover:text-gray-900 dark:hover:text-white">
            Experience
          </Link>
          <Link href="/contact" className="transition-colors hover:text-gray-900 dark:hover:text-white">
            Contact
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.emailUser}@${profile.emailDomain}`}
            className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
