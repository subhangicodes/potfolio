import Link from "next/link";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-zinc-100">{profile.name}</p>
          <p className="mt-1 text-xs text-zinc-400">
            {profile.title} • {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
          <Link href="/projects" className="transition-colors hover:text-zinc-100">
            Projects
          </Link>
          <Link href="/experience" className="transition-colors hover:text-zinc-100">
            Experience
          </Link>
          <Link href="/contact" className="transition-colors hover:text-zinc-100">
            Contact
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-emerald-400"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-emerald-400"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
