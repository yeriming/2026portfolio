import type { Project } from "@/data/projects";
import { overviews } from "@/data/overview";

type Row = { label: string; value: React.ReactNode };

export default function ProjectOverview({ project }: { project: Project }) {
  const overview = overviews[project.slug];
  if (!overview) return null;

  const rows: Row[] = [];
  rows.push({ label: "Project Type", value: overview.type ?? project.tags.join(" · ") });
  if (overview.team) rows.push({ label: "Team", value: overview.team });
  if (overview.role) rows.push({ label: "My Role", value: overview.role });
  if (overview.contributions?.length) {
    rows.push({
      label: "Key Contributions",
      value: (
        <ul className="space-y-1">
          {overview.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    });
  }
  if (overview.tools?.length) rows.push({ label: "Tools", value: overview.tools.join(" · ") });
  if (overview.outcomes?.length) {
    rows.push({
      label: "Outcomes",
      value: (
        <ul className="space-y-1">
          {overview.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    });
  }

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
