import { T, l } from "@/lib/i18n";
import type { Metadata } from "next";
import SelectedWork from "@/components/SelectedWork";
import TrackLinks from "@/components/TrackLinks";
import WorkCard from "@/components/WorkCard";
import WorkExplorer from "@/components/WorkExplorer";
import { projects } from "@/data/projects";
import { tracks, workMeta } from "@/data/work";

export const metadata: Metadata = {
  title: "Work | Yerim Lee",
  description: "Service planning, UX research, design, and marketing projects by Yerim Lee."
};

export default function WorkPage({ searchParams }: { searchParams: { for?: string } }) {
  const track = tracks.find((item) => item.id === searchParams.for);
  const trackProjects = track
    ? track.slugs.flatMap((slug) => projects.filter((project) => project.slug === slug))
    : [];

  return (
    <div className="page-shell">
      <section>
        <h1 className="page-title type-page-title text-text-primary">Work</h1>
        <p className="type-body mt-3 max-w-2xl text-text-primary">
          <T v={l("사람을 이해하고, 발견한 것을 서비스와 경험으로 만들고, 반응을 확인해 온 프로젝트들입니다.", "Projects where I studied people, turned findings into services and experiences, and checked the response.")} />
        </p>
      </section>

      <div className="mt-8">
        <TrackLinks active={track?.id ?? "all"} showAll />
      </div>

      {track ? (
        <section className="mt-12" aria-labelledby="track-work">
          <h2 id="track-work" className="type-section-title text-text-primary">
            {track.label}
          </h2>
          <p className="type-body mt-3 max-w-2xl text-text-primary">
            <T v={track.intro} />
          </p>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
            {trackProjects.map((project) => (
              <WorkCard key={project.slug} project={project} meta={workMeta[project.slug]} size="large" />
            ))}
          </div>
        </section>
      ) : (
        <section className="mt-12" aria-labelledby="selected-work">
          <h2 id="selected-work" className="type-section-title text-text-primary">
            Selected Work
          </h2>
          <SelectedWork />
        </section>
      )}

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
