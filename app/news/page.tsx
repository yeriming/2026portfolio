import { newsItems } from "@/data/news";

export default function NewsPage() {
  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">News</h1>
      </section>

      <section className="content-zone mt-8 space-y-6">
        {newsItems.map((item) => (
          <article key={`${item.date}-${item.textKr}`} className="timeline-row">
            <p className="type-timeline-date text-text-primary">{item.date}</p>
            <div className="border-l border-border pl-5">
              <p className="type-timeline-main text-text-primary">{item.textKr}</p>
              <p className="type-timeline-sub mt-1 text-text-primary">{item.textEn}</p>
              {item.linkUrl ? (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="type-timeline-sub mt-1 inline-block text-text-primary underline underline-offset-4"
                >
                  {item.linkLabel ?? item.linkUrl}
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
