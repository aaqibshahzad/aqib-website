"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, Blocks, Check, Cloud, Code2, Database, LayoutTemplate, Loader2, Server } from "lucide-react";
import { skillGroups } from "@/lib/data";
import { BentoCard, BentoGrid } from "./ui/bento-grid";
import { SectionHeading } from "./reveal";

const items = (title: string) => skillGroups.find((g) => g.title === title)?.items ?? [];

function Chips({ list }: { list: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {list.map((s) => (
        <span key={s} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
          {s}
        </span>
      ))}
    </div>
  );
}

/* ---------- Visuals ---------- */

const REQUESTS = [
  { m: "GET", p: "/api/v1/orders", s: 200, t: "12ms" },
  { m: "POST", p: "/api/v1/invoices", s: 201, t: "38ms" },
  { m: "GET", p: "/api/v1/tenants/42", s: 200, t: "9ms" },
  { m: "PATCH", p: "/api/v1/jobs/918", s: 200, t: "21ms" },
  { m: "POST", p: "/api/v1/auth/login", s: 200, t: "45ms" },
  { m: "DELETE", p: "/api/v1/sessions", s: 204, t: "7ms" },
  { m: "GET", p: "/graphql", s: 200, t: "18ms" },
  { m: "POST", p: "/webhooks/stripe", s: 200, t: "26ms" },
];
const METHOD_COLOR: Record<string, string> = {
  GET: "text-zinc-300",
  POST: "text-zinc-100",
  PATCH: "text-zinc-400",
  DELETE: "text-zinc-500",
};

function RequestLog() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1300);
    return () => clearInterval(id);
  }, []);
  const rows = Array.from({ length: 5 }, (_, i) => {
    const idx = (tick + i) % REQUESTS.length;
    return { ...REQUESTS[idx], key: tick + i };
  });
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px] sm:text-xs">
      <div className="mb-2 flex items-center justify-between text-zinc-500">
        <span>access.log</span>
        <span className="flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> live
        </span>
      </div>
      <ul className="space-y-1">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((r) => (
            <motion.li
              key={r.key}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-[56px_1fr_36px_40px] gap-2"
            >
              <span className={METHOD_COLOR[r.m]}>{r.m}</span>
              <span className="truncate text-zinc-300">{r.p}</span>
              <span className="text-zinc-500">{r.s}</span>
              <span className="text-right text-zinc-500">{r.t}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

const STEPS = ["git push", "composer install", "phpunit", "docker build", "deploy → prod"];

function Pipeline() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % (STEPS.length + 2)), 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="w-full rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs">
      <p className="mb-3 text-zinc-500">.github/workflows/deploy.yml</p>
      <ol className="relative space-y-3 border-l border-white/10 pl-5">
        {STEPS.map((s, i) => {
          const done = i < active;
          const running = i === active;
          return (
            <li key={s} className="relative flex items-center justify-between">
              <span
                className={`absolute -left-[27px] grid h-3.5 w-3.5 place-items-center rounded-full border ${
                  done
                    ? "border-zinc-600 bg-zinc-600"
                    : running
                      ? "border-accent bg-zinc-950"
                      : "border-white/20 bg-zinc-950"
                }`}
              >
                {done ? <Check size={9} className="text-zinc-950" strokeWidth={3} /> : null}
              </span>
              <span className={done ? "text-zinc-400" : running ? "text-accent" : "text-zinc-600"}>{s}</span>
              {running ? (
                <Loader2 size={12} className="animate-spin text-accent" />
              ) : done ? (
                <span className="text-[10px] text-zinc-600">passed</span>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-accent"
          animate={{ width: `${Math.min(active / STEPS.length, 1) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  );
}

const QUERIES = [
  "SELECT * FROM orders WHERE status = 'paid'",
  "INSERT INTO audit_log (user_id, action) …",
  "UPDATE tenants SET plan = 'pro' WHERE id = 42",
  "db.events.aggregate([{ $group: … }])",
];

function QueryVisual() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % QUERIES.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="w-full rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px]">
      <div className="mb-2 flex gap-1.5">
        {["users", "orders", "tenants"].map((t) => (
          <span key={t} className="rounded border border-zinc-800 px-1.5 py-0.5 text-zinc-400">
            {t}
          </span>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 8 }}
          transition={{ duration: 0.3 }}
          className="truncate text-zinc-300"
        >
          <span className="text-accent">›</span> {QUERIES[i]}
        </motion.p>
      </AnimatePresence>
      <p className="mt-1 text-zinc-500">✓ query ok · {[3, 5, 2, 8][i]} ms</p>
    </div>
  );
}

const BARS = [32, 48, 40, 62, 54, 70, 66, 84, 76, 92, 88, 100];

function ChartVisual() {
  const w = 300;
  const h = 80;
  const step = w / (BARS.length - 1);
  const line = BARS.map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)},${(h - (v / 100) * (h - 8)).toFixed(1)}`).join("");
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} className="h-[80px] w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="skills-chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--chart-5)" stopOpacity={0.3} />
          <stop offset="100%" stopColor="var(--chart-5)" stopOpacity={0} />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line}L${w},${h}L0,${h}Z`}
        fill="url(#skills-chart-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--chart-5)"
        strokeWidth={2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
    </svg>
  );
}

function CodeVisual() {
  return (
    <div className="w-full rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px] leading-relaxed">
      <p>
        <span className="text-zinc-500">public function</span> <span className="text-zinc-100">store</span>
        <span className="text-zinc-400">(Request $r)</span>
      </p>
      <p className="pl-3 text-zinc-400">
        <span className="text-zinc-500">return</span> Order::<span className="text-zinc-100">create</span>(
      </p>
      <p className="pl-6 text-zinc-400">
        $r-&gt;<span className="text-zinc-100">validated</span>()
      </p>
      <p className="pl-3 text-zinc-400">);</p>
    </div>
  );
}

function PluginToggles() {
  const rows = [
    { label: "SSO Bridge", on: true },
    { label: "AI Chatbot", on: true },
    { label: "Woo DIY Cards", on: true },
  ];
  return (
    <div className="flex w-full flex-col gap-1.5">
      {rows.map((row, i) => (
        <div
          key={row.label}
          className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-zinc-400"
        >
          {row.label}
          <motion.span
            className="flex h-4 w-7 items-center rounded-full bg-white/10 p-0.5"
            whileInView={{ backgroundColor: row.on ? "#ff6b3d" : "rgba(255,255,255,0.1)" }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.25 }}
          >
            <motion.span
              className="size-3 rounded-full bg-white"
              initial={{ x: 0 }}
              whileInView={{ x: row.on ? 12 : 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.25, type: "spring", stiffness: 400, damping: 25 }}
            />
          </motion.span>
        </div>
      ))}
    </div>
  );
}

function FrontendVisual() {
  return (
    <div className="grid w-full grid-cols-3 gap-1.5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          className={`h-8 rounded-md border border-white/10 ${i === 0 ? "col-span-2 bg-accent/15" : "bg-white/[0.04]"}`}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

/* ---------- Section ---------- */

export function SkillsBento() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading
        eyebrow="Skills"
        title="A back-end first, full-stack toolkit"
        description="From the database to the deploy pipeline: the tools I use to take products from idea to production."
      />
      <BentoGrid columns={3}>
        <BentoCard
          colSpan={2}
          icon={<Server />}
          title="Back-End & APIs"
          description="Laravel, CodeIgniter and Node.js services with clean, versioned APIs."
          visual={<RequestLog />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("Back-End")} />}
        />
        <BentoCard
          icon={<Code2 />}
          title="Languages"
          description="Strongly typed habits, readable code."
          visual={<CodeVisual />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("Languages")} />}
        />
        <BentoCard
          rowSpan={2}
          icon={<Cloud />}
          title="DevOps & Cloud"
          description="Every push tested, containerised and deployed automatically."
          visual={<Pipeline />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("DevOps & Cloud")} />}
        />
        <BentoCard
          icon={<BarChart3 />}
          title="Data Analysis"
          description="Python and SQL that turn raw data into decisions."
          visual={<ChartVisual />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("Data Analysis")} />}
        />
        <BentoCard
          icon={<Database />}
          title="Databases"
          description="Schema design, indexing and safe migrations."
          visual={<QueryVisual />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("Databases")} />}
        />
        <BentoCard
          icon={<Blocks />}
          title="WordPress"
          description="Custom plugins, themes and WooCommerce."
          visual={<PluginToggles />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("WordPress")} />}
        />
        <BentoCard
          icon={<LayoutTemplate />}
          title="Front-End"
          description="Vue and React UIs on top of my APIs."
          visual={<FrontendVisual />}
          spotlightColor="#ffffff"
          footer={<Chips list={items("Front-End")} />}
        />
      </BentoGrid>
    </section>
  );
}
