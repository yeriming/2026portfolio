import Link from "next/link";
import { tracks, type TrackId } from "@/data/work";

type TrackLinksProps = {
  active?: TrackId | "all";
  /** Adds an "All" tab (Work page). */
  showAll?: boolean;
};

export default function TrackLinks({ active, showAll = false }: TrackLinksProps) {
  const options = [
    ...(showAll ? [{ id: "all", label: "All", href: "/work" }] : []),
    ...tracks.map((track) => ({ id: track.id as string, label: track.label, href: `/work?for=${track.id}` }))
  ];

  return (
    <nav aria-label="Work by role" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Link
          key={option.id}
          href={option.href}
          aria-current={active === option.id ? "page" : undefined}
          className={`type-cta hover:no-underline rounded-full border border-text-primary px-5 py-2 transition ${
            active === option.id ? "bg-primary text-black" : "text-text-primary hover:bg-primary-subtle"
          }`}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}
