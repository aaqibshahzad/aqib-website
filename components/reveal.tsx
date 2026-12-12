"use client";

import { motion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-medium tracking-[-0.03em] text-white md:text-[2.75rem] md:leading-[1.1]">{title}</h2>
      {description ? <p className="mt-4 text-zinc-400">{description}</p> : null}
    </Reveal>
  );
}
