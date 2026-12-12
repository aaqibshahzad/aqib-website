import { Rocket, ShieldCheck, Zap } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";

type Node = { id: string; label: string; sub: string; x: number; y: number; color: string };

const W = 150;
const H = 58;

const NODES: Node[] = [
  { id: "client", label: "Client", sub: "Web · Mobile", x: 85, y: 210, color: "#737373" },
  { id: "nginx", label: "Nginx", sub: "Reverse proxy · SSL", x: 285, y: 210, color: "#737373" },
  { id: "api", label: "Laravel API", sub: "REST · Auth · RBAC", x: 500, y: 120, color: "#737373" },
  { id: "ws", label: "Node.js", sub: "WebSockets · Realtime", x: 500, y: 300, color: "#737373" },
  { id: "db", label: "MySQL", sub: "Postgres · Mongo", x: 725, y: 70, color: "#737373" },
  { id: "queue", label: "Redis Queue", sub: "Jobs · Cache", x: 725, y: 210, color: "#737373" },
  { id: "py", label: "Python", sub: "Pandas · Reports", x: 725, y: 350, color: "#737373" },
  { id: "workers", label: "Workers", sub: "Mail · PDF · Sync", x: 915, y: 210, color: "#737373" },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

function curve(a: Node, b: Node) {
  const x1 = a.x + W / 2;
  const x2 = b.x - W / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`;
}

const EDGES = [
  { d: curve(byId.client, byId.nginx), color: "#ff6b3d", dur: 2.2 },
  { d: curve(byId.nginx, byId.api), color: "#ff6b3d", dur: 2.4 },
  { d: curve(byId.nginx, byId.ws), color: "#ff6b3d", dur: 2.6 },
  { d: curve(byId.api, byId.db), color: "#ff6b3d", dur: 2.1 },
  { d: curve(byId.api, byId.queue), color: "#ff6b3d", dur: 2.5 },
  { d: curve(byId.ws, byId.queue), color: "#ff6b3d", dur: 2.8 },
  { d: curve(byId.ws, byId.py), color: "#ff6b3d", dur: 3 },
  { d: curve(byId.queue, byId.workers), color: "#ff6b3d", dur: 2 },
  // MySQL → Python reports (loops around the right side)
  { d: "M 800 80 C 840 80, 840 350, 800 350", color: "#ff6b3d", dur: 3.2 },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Secure by default",
    text: "Server-side validation, role-based access control, audit logging and safe migrations.",
  },
  {
    icon: Zap,
    title: "Built to scale",
    text: "Queued jobs, caching, multi-tenant databases and real-time services that stay fast under load.",
  },
  {
    icon: Rocket,
    title: "Shipped automatically",
    text: "Dockerised apps with GitHub Actions pipelines deploying to Linux, Nginx and VPS servers.",
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading
        eyebrow="How I build"
        title="Back-end systems, end to end"
        description="A typical stack I design and ship: request in, data out, background work handled, everything observable."
      />

      <Reveal>
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950/60 p-4 md:p-8">
          <div aria-hidden className="bg-dots absolute inset-0 opacity-60" />
          <div className="relative overflow-x-auto">
            <svg
              viewBox="0 0 1000 420"
              className="min-w-[720px] w-full"
              role="img"
              aria-label="Architecture diagram: client to Nginx, Laravel API and Node.js services, backed by MySQL, Redis queues, Python reporting and background workers"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {EDGES.map((e, i) => (
                <g key={i}>
                  <path d={e.d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
                  <path d={e.d} fill="none" stroke="#3a3a3a" strokeWidth={1.5} className="flow-line" />
                  <circle r={4} fill={e.color}>
                    <animateMotion dur={`${e.dur}s`} repeatCount="indefinite" path={e.d} begin={`${i * 0.3}s`} />
                  </circle>
                </g>
              ))}

              {NODES.map((n) => (
                <g key={n.id} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
                  <rect width={W} height={H} rx={8} fill="#111111" stroke="#2a2a2a" />
                  
                  <circle cx={18} cy={H / 2} r={5} fill={n.color}>
                    <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <text x={32} y={25} fill="#f4f4f5" fontSize={14} fontWeight={600} fontFamily="var(--font-geist-sans)">
                    {n.label}
                  </text>
                  <text x={32} y={42} fill="#71717a" fontSize={10.5} fontFamily="var(--font-geist-mono)">
                    {n.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </Reveal>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="h-full rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20">
              <p.icon size={20} className="mb-4 text-accent" />
              <h3 className="font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
