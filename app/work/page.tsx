import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
import WorkExplorer from "@/components/WorkExplorer";
import { projects } from "@/data/projects";
import { workMeta } from "@/data/work";

export const metadata: Metadata = {
  title: "Work | Yerim Lee",
  description: "Selected and complete projects by Yerim Lee."
};

export default function WorkPage() {
  const featured = projects
    .filter((project) => workMeta[project.slug]?.featured)
    .sort((a, b) => (workMeta[a.slug].featured ?? 0) - (workMeta[b.slug].featured ?? 0));

  return (
    <div className="page-shell">
      <section>
        <h1 className="page-title type-page-title text-text-primary">Work</h1>
        <p className="type-body mt-3 max-w-2xl text-text-primary">
          사랑하는 세계에 들어가는 경험을 만들고, 그 경험을 이해하기 위해 연구해 온 프로젝트들입니다.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="selected-work">
        <h2 id="selected-work" className="type-section-title text-text-primary">
          Selected Work
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {featured.map((project) => (
            <WorkCard key={project.slug} project={project} meta={workMeta[project.slug]} size="large" />
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-14" aria-labelledby="all-work">
        <h2 id="all-work" className="type-section-title text-text-primary">
          All Work
        </h2>
        <div className="mt-6">
          <WorkExplorer projects={projects} />
        </div>
      </section>
    </div>
  );
}
