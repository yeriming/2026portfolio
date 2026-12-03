import Link from "next/link";
import { projects } from "@/data/projects";
import { getProjectThumb, periodToSortableValue } from "@/lib/projectUtils";

export default function ProjectMasonryGrid() {
  const sortedProjects = [...projects]
    .filter((project) => project.showInProjectsGrid !== false)
    .sort((a, b) => periodToSortableValue(b.period) - periodToSortableValue(a.period));

  return (
    <div className="grid grid-cols-1 gap-[2px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {sortedProjects.map((project) => {
        const thumbSrc = getProjectThumb(project);
        if (!thumbSrc) return null;

        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block overflow-hidden bg-primary-subtle"
          >
            <div className="relative aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbSrc}
                alt={`${project.title} thumbnail`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-end justify-start bg-[#FDFF6C]/90 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:p-5">
                <div className="w-full max-w-[92%]">
                  <p className="type-timeline-date text-text-primary">
                    {project.period}
                  </p>
                  <p className="type-card-title mt-1 text-text-primary">
                    {project.title}
                  </p>
                  <p
                    className="type-card-summary mt-2 text-text-primary"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    }}
                  >
                    {project.summary}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
