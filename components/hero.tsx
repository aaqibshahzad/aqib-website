"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubIcon } from "./icons";
import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";

const WORDS = ["REST APIs", "Laravel back-ends", "Node.js services", "WordPress plugins", "CI/CD pipelines"];

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="whitespace-nowrap text-accent [grid-area:1/1]"
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;
const up = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.07 * i, ease } }),
};

export function Hero() {
  const time = useLocalTime(profile.timezone);

  const meta = [
    { k: "Based in", v: profile.location },
    { k: "Local time", v: time ? `${time} PKT` : "--:-- PKT" },
    { k: "Focus", v: "Back-end · APIs · DevOps" },
    { k: "Status", v: "Open to work", live: true },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_1fr]">
          <motion.div initial="hidden" animate="show">
            <motion.p variants={up} custom={0} className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              {profile.name} — {profile.role}
            </motion.p>

            <motion.h1
              variants={up}
              custom={1}
              className="text-[2.6rem] font-medium leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl md:text-[4.2rem]"
            >
              I build
              <br />
              <RotatingWord />
              <br />
              <span className="text-zinc-500">that hold up in production.</span>
            </motion.h1>

            <motion.p variants={up} custom={2} className="mt-8 max-w-lg text-[17px] leading-relaxed text-zinc-400">
              4+ years shipping secure back-ends in PHP, Laravel and Node.js — automated with Python, containerised with
              Docker and deployed through CI/CD.
            </motion.p>

            <motion.div variants={up} custom={3} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                Selected work
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
              >
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center rounded-md border border-zinc-800 p-2.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <GithubIcon size={17} />
              </a>
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-800 px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-600"
                >
                  <Download size={15} /> CV
                </a>
              ) : null}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="lg:pt-10"
          >
            <Terminal title="~/api — zsh" className="max-h-none max-w-none bg-[#0e0e0e] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
              <TypingAnimation duration={28} className="text-zinc-100">$ curl -s localhost:8000/api/developer | jq</TypingAnimation>
              <AnimatedSpan className="text-zinc-600">{"{"}</AnimatedSpan>
              <AnimatedSpan className="pl-4">
                <span>
                  <span className="text-zinc-400">&quot;name&quot;</span>: <span className="text-zinc-100">&quot;{profile.name}&quot;</span>,
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="pl-4">
                <span>
                  <span className="text-zinc-400">&quot;stack&quot;</span>: <span className="text-zinc-100">[&quot;Laravel&quot;, &quot;Node.js&quot;, &quot;Python&quot;]</span>,
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="pl-4">
                <span>
                  <span className="text-zinc-400">&quot;devops&quot;</span>: <span className="text-zinc-100">[&quot;Docker&quot;, &quot;GitHub Actions&quot;, &quot;Nginx&quot;]</span>,
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="pl-4">
                <span>
                  <span className="text-zinc-400">&quot;experience_years&quot;</span>: <span className="text-accent">4</span>,
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="pl-4">
                <span>
                  <span className="text-zinc-400">&quot;open_to_work&quot;</span>: <span className="text-accent">true</span>
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-zinc-600">{"}"}</AnimatedSpan>
              <TypingAnimation duration={35} className="mt-3 text-zinc-100">$ docker compose up -d</TypingAnimation>
              <AnimatedSpan className="text-zinc-400">✓ mysql    started</AnimatedSpan>
              <AnimatedSpan className="text-zinc-400">✓ redis    started</AnimatedSpan>
              <AnimatedSpan className="text-zinc-400">✓ laravel  started</AnimatedSpan>
              <AnimatedSpan className="text-zinc-100">
                <span>
                  ready in <span className="text-accent">1.8s</span>
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-zinc-100">
                <span>
                  $ <span className="animate-blink text-accent">▋</span>
                </span>
              </AnimatedSpan>
            </Terminal>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 grid grid-cols-2 gap-px border-y border-zinc-800/80 bg-zinc-800/80 md:grid-cols-4"
        >
          {meta.map((m) => (
            <div key={m.k} className="bg-background px-5 py-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-600">{m.k}</dt>
              <dd className="mt-2 flex items-center gap-2 text-sm text-zinc-200">
                {m.live ? (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                ) : null}
                {m.v}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
