import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";
import { workMeta } from "@/data/work";

/** Five featured projects: two pairs, then the fifth across the full row. */
export default function SelectedWork() {
  const featured = projects
    .filter((project) => workMeta[project.slug]?.featured)
    .sort((a, b) => (workMeta[a.slug].featured ?? 0) - (workMeta[b.slug].featured ?? 0));

  return (
    <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
      {featured.map((project, index) => (
        <WorkCard
          key={project.slug}
          project={project}
          meta={workMeta[project.slug]}
          size={index === featured.length - 1 && featured.length % 2 === 1 ? "wide" : "large"}
        />
      ))}
    </div>
  );
}
