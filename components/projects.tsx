"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Blocks, Lock, Server } from "lucide-react";
import { laravelProjects, wordpressProjects, type Project } from "@/lib/data";
import { SectionHeading } from "./reveal";

type Item = Project & { category: "Laravel / Full-Stack" | "WordPress" };

const ALL: Item[] = [
  ...laravelProjects.map((p) => ({ ...p, category: "Laravel / Full-Stack" as const })),
  ...wordpressProjects.map((p) => ({ ...p, category: "WordPress" as const })),
];

const FILTERS = ["All", "Laravel / Full-Stack", "WordPress"] as const;
type Filter = (typeof FILTERS)[number];

function SpotlightCard({ p }: { p: Item }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const Icon = p.category === "WordPress" ? Blocks : Server;
  return (
    <article
      onMouseMove={onMove}
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-950/60 p-6 transition duration-300 hover:border-white/20 ${
        p.featured ? "shine-border" : ""
      }`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(400px circle at var(--mx) var(--my), rgba(255,255,255,0.045), transparent 60%)",
        }}
      />
      <div className="relative mb-4 flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-accent">
          <Icon size={16} />
        </span>
        {p.featured ? (
          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent ring-1 ring-accent/30">
            featured
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600">
            <Lock size={11} /> private repo
          </span>
        )}
      </div>
      <h3 className="relative text-lg font-semibold text-white transition group-hover:text-accent">{p.title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = filter === "All" ? ALL : ALL.filter((p) => p.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="Products shipped for clients and employers. Most live in private repositories, so they're described rather than linked."
      />

      <div role="tablist" aria-label="Filter projects" className="mb-8 inline-flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1">
        {FILTERS.map((f) => {
          const count = f === "All" ? ALL.length : ALL.filter((p) => p.category === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-2 text-sm transition ${active ? "text-zinc-950" : "text-zinc-400 hover:text-white"}`}
            >
              {active ? (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              ) : null}
              <span className="relative">
                {f} <span className={active ? "text-zinc-500" : "text-zinc-600"}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.03 }}
            >
              <SpotlightCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
