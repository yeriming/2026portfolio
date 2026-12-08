import type { Project } from "@/data/projects";
import { projectText } from "@/data/text";
import { T, type L } from "@/lib/i18n";

type Row = { label: string; value: React.ReactNode };

const list = (items: L[]) => (
  <ul className="space-y-1">
    {items.map((item) => (
      <li key={item.en}>
        <T v={item} />
      </li>
    ))}
  </ul>
);

export default function ProjectOverview({ project }: { project: Project }) {
  const text = projectText[project.slug];
  if (!text) return null;

  const rows: Row[] = [
    { label: "Period", value: project.period },
    { label: "Project Type", value: <T v={text.type} /> }
  ];
  if (text.team) rows.push({ label: "Team", value: <T v={text.team} /> });
  rows.push({ label: "My Role", value: <T v={text.role} /> });
  if (text.contributions) rows.push({ label: "Key Contributions", value: list(text.contributions) });
  if (text.tools) rows.push({ label: "Tools", value: text.tools.join(" · ") });
  if (text.outcomes) rows.push({ label: "Outcomes", value: list(text.outcomes) });

  return (
    <section className="mt-8 border-t border-border pt-6" aria-label="Project overview">
      <h2 className="type-section-title text-text-primary">Project Overview</h2>
      <dl className="mt-4 space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 md:grid-cols-[180px_1fr] md:gap-8">
            <dt className="type-meta font-semibold text-text-primary">{row.label}</dt>
            <dd className="type-body text-text-primary">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
