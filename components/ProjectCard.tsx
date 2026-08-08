import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        return `https://www.youtube.com${parsed.pathname}?rel=0`;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
  } catch {
    return null;
  }

  return null;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardThumbnail = project.projectsThumbnail ?? project.thumbnail;
  const cardThumbnailYouTubeUrl = project.projectsThumbnailYouTubeUrl ?? project.thumbnailYouTubeUrl;
  const youtubeEmbedUrl = cardThumbnailYouTubeUrl
    ? getYouTubeEmbedUrl(cardThumbnailYouTubeUrl)
    : null;

  return (
    <article className="project-card group flex h-full flex-col overflow-hidden border border-border/80 bg-white shadow-[0_14px_34px_-28px_rgba(20,26,68,0.45)] transition hover:-translate-y-1">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary-subtle md:aspect-[16/10]">
        {youtubeEmbedUrl ? (
          <iframe
            src={youtubeEmbedUrl}
            title={`${project.title} thumbnail video`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : cardThumbnail ? (
          <Image src={cardThumbnail} alt={`${project.title} thumbnail`} fill className="object-cover" />
        ) : null}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/95 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <p className="type-card-summary text-center text-text-primary">
            {project.title}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-6">
        <div>
          <h3
            className="type-card-title min-h-[3.6rem] text-text-primary md:min-h-[4.2rem]"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}
          >
            {project.title}
          </h3>
          <p className="type-meta mt-1.5 text-text-secondary md:mt-2">{project.period}</p>
        </div>

        <p
          className="type-card-summary mt-3 min-h-[4.05rem] text-text-secondary md:mt-4 md:min-h-[4.5rem]"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {project.summary}
        </p>

        <div className="type-meta mt-auto flex flex-wrap items-center gap-1.5 pt-5 md:gap-2 md:pt-6">
          <Link
            href={`/projects/${project.slug}`}
            className="type-cta rounded-lg border border-primary bg-primary px-2.5 py-1 text-text-primary transition hover:opacity-90 md:px-3 md:py-1.5"
          >
            View Details →
          </Link>
          {project.paperLink ? (
            <a
              href={project.paperLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-2.5 py-1 text-text-primary underline underline-offset-2 transition hover:border-primary hover:text-text-primary md:px-3 md:py-1.5"
            >
              DOI
            </a>
          ) : null}
          {project.pdfLink ? (
            <a
              href={project.pdfLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-2.5 py-1 text-text-primary underline underline-offset-2 transition hover:border-primary hover:text-text-primary md:px-3 md:py-1.5"
            >
              PDF
            </a>
          ) : null}
          {project.videoUrl ? (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-2.5 py-1 text-text-primary underline underline-offset-2 transition hover:border-primary hover:text-text-primary md:px-3 md:py-1.5"
            >
              Video
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
