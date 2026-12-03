import Link from "next/link";
import type { Project } from "@/data/projects";
import type { WorkMeta } from "@/data/work";
import { formatYear, getProjectThumb } from "@/lib/projectUtils";

type WorkCardProps = {
  project: Project;
  meta: WorkMeta;
  size?: "large" | "regular";
};

export default function WorkCard({ project, meta, size = "regular" }: WorkCardProps) {
  const thumbSrc = getProjectThumb(project);
  const title = meta.shortTitle ?? project.title;
  const description = meta.oneLiner ?? project.summary;
  const large = size === "large";

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-primary-subtle ${large ? "aspect-[4/3]" : "aspect-square"}`}>
        {thumbSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbSrc}
            alt={`${title} thumbnail`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : null}
      </div>
      <div className="mt-3">
        {meta.tagline && large ? (
          <p className="type-timeline-date italic text-text-primary">{meta.tagline}</p>
        ) : null}
        <p className="type-timeline-date text-text-primary">{formatYear(project.period)}</p>
        <h3 className="type-card-title mt-1 text-text-primary group-hover:underline group-hover:underline-offset-4">
          {title}
        </h3>
        <p
          className="type-card-summary mt-1 text-text-primary"
          style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
        >
          {description}
        </p>
        {meta.outcome ? (
          <p className="mt-2">
            <span className="bg-primary px-1 type-card-summary text-black">{meta.outcome}</span>
          </p>
        ) : null}
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          {project.tags.map((tag) => (
            <li key={tag} className="type-card-summary text-text-primary">
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
