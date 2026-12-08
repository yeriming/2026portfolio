import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import ProjectOverview from "@/components/ProjectOverview";
import { projects } from "@/data/projects";
import { projectText } from "@/data/text";
import { T } from "@/lib/i18n";

type ProjectDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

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

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const visualImages =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.posterImage
        ? [project.posterImage]
        : [];
  const keyVisualVideoUrl = project.keyVisualYouTubeUrl ?? project.videoUrl;
  const embeddedVideoUrl = keyVisualVideoUrl ? getYouTubeEmbedUrl(keyVisualVideoUrl) : null;
  const text = projectText[project.slug];

  return (
    <div className="page-shell">
      <section className="content-zone border-b border-border pb-12">
        <p className="type-meta text-text-secondary">{project.period}</p>
        <h1 className="page-title type-page-title mt-3 text-text-primary">
          {text ? <T v={text.title} /> : project.title}
        </h1>
        {text ? (
          <p className="type-brand mt-3 text-text-primary">
            <T v={text.oneLiner} />
          </p>
        ) : null}
        <div className="type-meta mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.paperLink ? (
            <a href={project.paperLink} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              DOI
            </a>
          ) : null}
          {project.pdfLink ? (
            <a href={project.pdfLink} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              PDF
            </a>
          ) : null}
          {keyVisualVideoUrl ? (
            <a href={keyVisualVideoUrl} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              Video
            </a>
          ) : null}
        </div>
        <ProjectOverview project={project} />
        {text?.summary ? (
          <p className="type-body mt-8 border-t border-border pt-6 text-text-primary">
            <T v={text.summary} />
          </p>
        ) : null}
      </section>

      <CaseStudy slug={project.slug} />

      <section className="content-zone py-12">
        {embeddedVideoUrl ? (
          <div className="overflow-hidden bg-primary-subtle">
            <div className="aspect-video w-full">
              <iframe
                src={embeddedVideoUrl}
                title={`${project.title} key visual video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ) : null}
        {visualImages.length > 0 ? (
          <div className="mt-4 grid gap-4 grid-cols-1">
            {visualImages.map((imageSrc, index) => (
              <div key={`${imageSrc}-${index}`} className="overflow-hidden bg-primary-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc} alt={`${project.title} visual ${index + 1}`} className="block h-auto w-full object-contain" />
              </div>
            ))}
          </div>
        ) : !embeddedVideoUrl ? (
          <div className="h-64 bg-primary-subtle" />
        ) : null}
      </section>

      <div className="content-zone">
        <Link
          href="/work"
          className="type-cta text-black hover:!text-black"
        >
          Back to Work
        </Link>
      </div>
    </div>
  );
}
