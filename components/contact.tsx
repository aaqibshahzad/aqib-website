"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "./reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.whatsapp ? [{ label: "WhatsApp", value: "Message on WhatsApp", href: profile.whatsapp }] : []),
    { label: "GitHub", value: `github.com/${profile.githubHandle}`, href: profile.github },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Contact</p>
          <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-white md:text-6xl">
            Have a project
            <br />
            or a role in mind?
          </h2>
          <p className="mt-6 max-w-md text-zinc-400">
            Open to remote roles and freelance work, and to relocating to Lahore or Islamabad. I usually reply within a
            day ({profile.timezoneLabel}).
          </p>
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-zinc-800 px-4 py-2.5 font-mono text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
          >
            {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
            {copied ? "Copied to clipboard" : "Copy email address"}
          </button>
        </Reveal>

        <Reveal delay={0.1} className="lg:pt-10">
          <ul className="border-t border-zinc-800">
            {links.map((l) => (
              <li key={l.label} className="border-b border-zinc-800">
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 py-6"
                >
                  <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-zinc-600">
                    {l.label}
                  </span>
                  <span className="flex-1 truncate text-lg text-zinc-200 transition-colors group-hover:text-white md:text-xl">
                    {l.value}
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-zinc-600 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Karachi, Pakistan · Available worldwide</p>
      </div>
    </footer>
  );
}
