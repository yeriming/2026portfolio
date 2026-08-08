import type { Publication } from "@/data/publications";

type PublicationItemProps = {
  publication: Publication;
};

export default function PublicationItem({ publication }: PublicationItemProps) {
  const detailLink = publication.doi ?? publication.pdf;
  const paperLink = publication.pdf ?? publication.doi;

  return (
    <article className="py-2">
      <h3 className="type-body text-text-primary">
        {publication.title}
      </h3>
      <p className="type-body mt-2 text-text-secondary">
        {publication.authors.map((author, index) => (
          <span key={author.name}>
            {author.isMe ? <strong className="font-semibold text-text-primary">{author.name}</strong> : author.name}
            {index < publication.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>
      <p className="type-body mt-1 italic text-text-secondary">
        {publication.venue} ({publication.status}) · {publication.year}
      </p>
      <div className="type-body mt-4 flex flex-wrap items-center gap-4">
        {detailLink ? (
          <a
            href={detailLink}
            target="_blank"
            rel="noreferrer"
            className="type-cta text-text-primary underline underline-offset-4 transition hover:text-text-primary"
          >
            DOI
          </a>
        ) : null}
        {paperLink ? (
          <a
            href={paperLink}
            target="_blank"
            rel="noreferrer"
            className="type-cta text-text-primary underline underline-offset-4 transition hover:text-text-primary"
          >
            PDF
          </a>
        ) : null}
      </div>
    </article>
  );
}
