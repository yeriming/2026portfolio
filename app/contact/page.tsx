export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">Contact</h1>
        <p className="type-body mt-3 text-text-primary">Let&apos;s explore what&apos;s possible.</p>
      </section>

      <section className="content-zone mt-8">
        <div className="space-y-6">
          <div>
            <p className="type-section-title text-text-primary">Email</p>
            <a href="mailto:yerimisyerim@ewha.ac.kr" className="type-body mt-2 inline-block text-text-primary">
              yerimisyerim@ewha.ac.kr
            </a>
          </div>
          <div>
            <p className="type-section-title text-text-primary">LinkedIn</p>
            <a
              href="https://www.linkedin.com/in/yayrim/"
              target="_blank"
              rel="noreferrer"
              className="type-body mt-2 inline-block text-text-primary"
            >
              linkedin.com/in/yayrim
            </a>
          </div>
          <div>
            <p className="type-section-title text-text-primary">GitHub</p>
            <a
              href="https://github.com/yeriming"
              target="_blank"
              rel="noreferrer"
              className="type-body mt-2 inline-block text-text-primary"
            >
              github.com/yeriming
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
