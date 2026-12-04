import type { Metadata } from "next";
import ContactActions from "@/components/ContactActions";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Subhangi Burnwal — Full-Stack Developer in Bengaluru, India.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Contact
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        {profile.contact.headline}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        {profile.contact.description}
      </p>

      <ContactActions />
    </div>
  );
}
