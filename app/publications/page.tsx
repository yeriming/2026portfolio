import PublicationItem from "@/components/PublicationItem";
import { publications } from "@/data/publications";

const awards = [
  "ACM CHI 2025 Student Design Competition Finalist",
  "Minister of Science and ICT Award, XR Device Content Makeathon (2024)",
  "Game Changer Award, Ewha Social Economy Startup Academy (2022)"
];

export default function PublicationsPage() {
  const sortedPublications = [...publications].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">Awards & Publications</h1>
      </section>

      <section className="content-zone mt-10">
        <h2 className="type-section-title text-text-primary">Awards</h2>
        <div className="mt-3 border-b border-border" />
        <ul className="type-body mt-4 space-y-2 text-text-primary">
          {awards.map((award) => (
            <li key={award} className="flex gap-2">
              <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{award}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-zone mt-10 border-b border-border pb-4">
        <h2 className="type-section-title text-text-primary">Academic Publications</h2>
      </section>

      <section className="content-zone mt-4 space-y-5">
        {sortedPublications.map((publication) => (
          <PublicationItem key={publication.title} publication={publication} />
        ))}
      </section>
    </div>
  );
}
