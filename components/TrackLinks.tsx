import Link from "next/link";
import { tracks } from "@/data/work";

/** Home shortcuts into the role-filtered work list. */
export default function TrackLinks() {
  return (
    <nav aria-label="Work by role" className="flex flex-wrap gap-2">
      {tracks.map((track) => (
        <Link
          key={track.id}
          href={`/work?for=${track.id}`}
          className="type-cta rounded-full border border-text-primary px-5 py-2 text-text-primary transition hover:bg-primary-subtle hover:no-underline"
        >
          {track.label}
        </Link>
      ))}
    </nav>
  );
}
