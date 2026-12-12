"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { GitBranch } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "./reveal";

const HASHES = ["a3f9c21", "7be04d8", "1c5e9fa"];

export function ExperienceTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading eyebrow="Experience" title="git log --career" description="Where I've shipped production code." />

      <ol ref={ref} className="relative ml-3 space-y-10 pl-10 md:ml-6">
        <span aria-hidden className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-white/10" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent"
        />

        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              aria-hidden
              className="absolute -left-[49px] top-7 grid h-[18px] w-[18px] place-items-center rounded-full border border-accent/50 bg-zinc-950"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
            </motion.span>

            <article className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:border-white/20 hover:bg-white/[0.035] md:p-8">
              <p className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-zinc-300">commit {HASHES[i % HASHES.length]}</span>
                {i === 0 ? (
                  <span className="rounded bg-accent/10 px-1.5 py-0.5 text-accent">(most recent)</span>
                ) : null}
                <span className="text-zinc-500">· {job.period}</span>
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <GitBranch size={14} /> {job.company}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-zinc-400">
                    <span className="mt-0.5 font-mono text-accent/70">+</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
