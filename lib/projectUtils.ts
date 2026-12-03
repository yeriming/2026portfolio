import type { Project } from "@/data/projects";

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

export function getProjectThumb(project: Project) {
  if (project.projectsThumbnail) return project.projectsThumbnail;
  if (project.projectsThumbnailYouTubeUrl) return getYouTubeThumbUrl(project.projectsThumbnailYouTubeUrl);
  if (project.galleryThumbnail) return project.galleryThumbnail;
  if (project.galleryThumbnailYouTubeUrl) return getYouTubeThumbUrl(project.galleryThumbnailYouTubeUrl);
  if (project.thumbnail) return project.thumbnail;
  if (project.thumbnailYouTubeUrl) return getYouTubeThumbUrl(project.thumbnailYouTubeUrl);
  if (project.galleryImages && project.galleryImages.length > 0) return project.galleryImages[0];
  return null;
}

export function periodToSortableValue(period: string) {
  const [start] = period.split("–").map((item) => item.trim());
  const match = start.match(/(\d{4})\.(\d{2})/);
  if (!match) return 0;
  return Number(match[1]) * 100 + Number(match[2]);
}

export function formatYear(period: string) {
  const [start, end] = period.split("–").map((item) => item.trim());
  const startYear = start.match(/\d{4}/)?.[0];
  const endYear = end?.match(/\d{4}/)?.[0];
  if (!startYear) return period;
  if (end && /present/i.test(end)) return `${startYear} – Present`;
  return endYear && endYear !== startYear ? `${startYear} – ${endYear}` : startYear;
}
