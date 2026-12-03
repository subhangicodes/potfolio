import type { Metadata } from "next";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Subhangi Burnwal — Associate Full Stack Developer in Bengaluru, India.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        Contact
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
        {profile.contact.headline}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
        {profile.contact.description}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900/80"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Email
          </p>
          <p className="mt-2 text-base font-medium text-zinc-100">
            {profile.email}
          </p>
          <p className="mt-1 text-xs text-zinc-400">Click to send an email</p>
        </a>

        <a
          href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900/80"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Phone
          </p>
          <p className="mt-2 text-base font-medium text-zinc-100">
            {profile.phone}
          </p>
          <p className="mt-1 text-xs text-zinc-400">Bengaluru, India</p>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900/80"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            GitHub
          </p>
          <p className="mt-2 text-base font-medium text-zinc-100">
            github.com/subhangicodes
          </p>
          <p className="mt-1 text-xs text-zinc-400">View repositories &amp; code</p>
        </a>

        <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            LinkedIn
          </p>
          <p className="mt-2 text-base font-medium text-zinc-300">
            Add your LinkedIn profile URL
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Update in src/data/portfolio.ts
          </p>
        </div>
      </div>
    </div>
  );
}
