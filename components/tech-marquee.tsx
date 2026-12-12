const ROW_1 = ["PHP", "Laravel", "Node.js", "Express", "Python", "CodeIgniter 4", "GraphQL", "WebSockets", "REST APIs"];
const ROW_2 = [
  "Docker",
  "GitHub Actions",
  "Nginx",
  "Ubuntu",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Vue.js",
  "React",
  "WordPress",
  "Pandas",
];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-x group flex overflow-hidden">
      <ul
        className={`flex shrink-0 items-center gap-3 pr-3 group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-zinc-500 transition-colors hover:text-zinc-100"
          >
            {t}
            <span className="text-zinc-700">/</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies" className="border-b border-zinc-800/80 py-7">
      <div className="flex flex-col gap-4">
        <Row items={ROW_1} />
        <Row items={ROW_2} reverse />
      </div>
    </section>
  );
}
