"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

export default function ContactActions() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const getEmail = () => `${profile.emailUser}@${profile.emailDomain}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(getEmail());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in some contexts
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-2">
      {/* Left: Direct Contact Priority (Email -> LinkedIn -> Resume -> WhatsApp) */}
      <div className="space-y-4">
        {/* 1. Primary: Email me + Copy */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Primary Contact
          </p>
          <h2 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
            Email
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Best way to reach me for roles, interviews, or project inquiries.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.emailUser}@${profile.emailDomain}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-90"
            >
              Email me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>
        </div>

        {/* 2. LinkedIn & 3. Resume */}
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={profile.linkedin || "https://linkedin.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-indigo-500/40 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
              LinkedIn
            </span>
            <span className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
              Connect ↗
            </span>
          </a>

          <Link
            href={profile.resumeUrl}
            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-indigo-500/40 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
              Resume
            </span>
            <span className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
              View / Download →
            </span>
          </Link>
        </div>
      </div>

      {/* Right: Contact Form Fallback */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Send a Message
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Prefer not to open your mail app? Leave a quick message here.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-5 text-sm text-indigo-700 dark:text-indigo-200">
            Thanks for reaching out! Your message has been noted. For a faster
            reply, feel free to use the <strong>Email me</strong> button or{" "}
            <strong>LinkedIn</strong>.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-[#0B0F19] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-[#0B0F19] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or project..."
                className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-[#0B0F19] dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-90"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
