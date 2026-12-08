import Link from "next/link";
import type { Project } from "@/data/projects";
import { projectText } from "@/data/text";
import type { WorkMeta } from "@/data/work";
import { T } from "@/lib/i18n";
import { formatYear, getProjectThumb } from "@/lib/projectUtils";

type WorkCardProps = {
  project: Project;
  meta: WorkMeta;
  size?: "wide" | "large" | "regular";
};

export default function WorkCard({ project, meta, size = "regular" }: WorkCardProps) {
  const text = projectText[project.slug];
  const thumbSrc = getProjectThumb(project);
  const wide = size === "wide";
  const aspect = size === "regular" ? "aspect-square" : "aspect-[4/3]";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block hover:no-underline ${wide ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-6" : ""}`}
    >
      <div className={`relative overflow-hidden bg-primary-subtle ${aspect}`}>
        {thumbSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbSrc}
            alt={text.short.ko}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : null}
      </div>
      <div className={wide ? "mt-3 md:mt-0 md:self-end" : "mt-3"}>
        {meta.tagline && size !== "regular" ? (
          <p className="type-timeline-date italic text-text-primary">{meta.tagline}</p>
        ) : null}
        <p className="type-card-summary mt-2 text-muted">
          <T v={text.type} /> · {formatYear(project.period)}
        </p>
        <h3 className="type-card-title mt-1 text-text-primary group-hover:underline group-hover:underline-offset-4">
          <T v={text.short} />
        </h3>
        <p className="type-card-summary mt-1 text-text-primary">
          <T v={text.oneLiner} />
        </p>
        <p className="type-card-summary mt-2 text-text-primary">
          <span className="font-semibold">Role</span> <T v={text.role} />
        </p>
        {text.highlight ? (
          <p className="mt-2">
            <span className="type-card-summary box-decoration-clone bg-primary px-1 text-black">
              <T v={text.highlight} />
            </span>
          </p>
        ) : null}
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Capabilities">
          {meta.capabilities.map((item) => (
            <li key={item} className="rounded-full border border-border px-2.5 py-0.5 text-[0.8rem] text-text-primary">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
