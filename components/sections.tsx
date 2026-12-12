import { Award, GraduationCap, School } from "lucide-react";
import { education, profile } from "@/lib/data";
import { CountUp } from "./count-up";
import { Reveal, SectionHeading } from "./reveal";

const STATS = [
  { to: 4, suffix: "+", label: "Years in production" },
  { to: 3, suffix: "", label: "Companies shipped for" },
  { to: 16, suffix: "+", label: "Apps & plugins delivered" },
  { to: 7, suffix: "", label: "Tech domains, DB → DevOps" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="About" title="Code that ships, scales and stays clean." />
          <Reveal delay={0.1}>
            <div className="rounded-xl border border-white/10 bg-black/30 p-5 font-mono text-[13px] leading-relaxed">
              <p className="text-zinc-500">// config/developer.php</p>
              <p>
                <span className="text-accent">return</span> <span className="text-zinc-400">[</span>
              </p>
              <p className="pl-4">
                <span className="text-accent">&apos;based_in&apos;</span> <span className="text-zinc-500">=&gt;</span>{" "}
                <span className="text-zinc-300">&apos;Karachi, PK&apos;</span>,
              </p>
              <p className="pl-4">
                <span className="text-accent">&apos;remote&apos;</span> <span className="text-zinc-500">=&gt;</span>{" "}
                <span className="text-accent">true</span>,
              </p>
              <p className="pl-4">
                <span className="text-accent">&apos;relocate&apos;</span> <span className="text-zinc-500">=&gt;</span>{" "}
                <span className="text-zinc-300">[&apos;Lahore&apos;, &apos;Islamabad&apos;]</span>,
              </p>
              <p className="pl-4">
                <span className="text-accent">&apos;timezone&apos;</span> <span className="text-zinc-500">=&gt;</span>{" "}
                <span className="text-zinc-300">&apos;UTC+5&apos;</span>,
              </p>
              <p className="text-zinc-400">];</p>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-3">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-zinc-300">{profile.summary}</p>
            <p className="mt-5 leading-relaxed text-zinc-400">
              I enjoy the parts of a product most people never see: the data model, the queue that
              never drops a job, the permission check that can&apos;t be bypassed, and the pipeline that
              makes every deploy boring.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.06}>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/20">
                  <p className="text-4xl font-semibold tracking-tight text-white">
                    <CountUp to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const EDU_ICONS = [GraduationCap, Award, School];

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Education" title="Always learning" />
      <div className="grid gap-4 md:grid-cols-3">
        {education.map((e, i) => {
          const Icon = EDU_ICONS[i] ?? GraduationCap;
          return (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20">
                <Icon size={20} className="mb-4 text-accent" />
                <h3 className="font-semibold text-white">{e.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{e.place}</p>
                <p className="mt-4 font-mono text-xs text-zinc-500">{e.period}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
