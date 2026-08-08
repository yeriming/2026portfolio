"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectShowcaseProps = {
  projects: Project[];
};

function getYouTubeThumbUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
    }
  } catch {
    return null;
  }

  return null;
}

function getProjectThumb(project: Project) {
  if (project.galleryThumbnail) return project.galleryThumbnail;
  if (project.galleryThumbnailYouTubeUrl) return getYouTubeThumbUrl(project.galleryThumbnailYouTubeUrl);
  if (project.projectsThumbnail) return project.projectsThumbnail;
  if (project.projectsThumbnailYouTubeUrl) return getYouTubeThumbUrl(project.projectsThumbnailYouTubeUrl);
  if (project.thumbnail) return project.thumbnail;
  if (project.thumbnailYouTubeUrl) return getYouTubeThumbUrl(project.thumbnailYouTubeUrl);
  if (project.galleryImages && project.galleryImages.length > 0) return project.galleryImages[0];
  return null;
}

function periodToSortableValue(period: string) {
  const [start] = period.split("–").map((item) => item.trim());
  const match = start.match(/(\d{4})\.(\d{2})/);
  if (!match) return 0;
  return Number(match[1]) * 100 + Number(match[2]);
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const visibleProjects = useMemo(
    () =>
      [...projects]
        .filter((project) => Boolean(getProjectThumb(project)))
        .sort((a, b) => periodToSortableValue(b.period) - periodToSortableValue(a.period)),
    [projects]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = visibleProjects[activeIndex];

  if (!activeProject) {
    return null;
  }

  const thumbnailSrc = getProjectThumb(activeProject);

  return (
    <section>
      <div className="relative overflow-hidden border border-border bg-primary-subtle">
        <Link href={`/projects/${activeProject.slug}`} className="block">
          <div className="relative aspect-[16/10] w-full">
            {thumbnailSrc ? (
              <Image src={thumbnailSrc} alt={`${activeProject.title} showcase image`} fill className="object-cover" priority />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="type-label text-white/85">{activeProject.period}</p>
              <h2 className="type-section-title mt-2 max-w-4xl text-white">
                {activeProject.title}
              </h2>
            </div>
          </div>
        </Link>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {visibleProjects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                activeIndex === index ? "bg-text-primary" : "bg-border hover:bg-text-secondary/50"
              }`}
              aria-label={`Go to ${project.title}`}
            />
          ))}
        </div>
        <Link href="/archive" className="type-meta font-medium text-text-secondary hover:text-text-primary">
          View archive →
        </Link>
      </div>
    </section>
  );
}
