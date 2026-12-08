import { projectText } from "@/data/text";
import { T } from "@/lib/i18n";

export default function CaseStudy({ slug }: { slug: string }) {
  const sections = projectText[slug]?.caseStudy;
  if (!sections) return null;

  return (
    <section className="content-zone border-b border-border py-12" aria-label="Case study">
      <div className="space-y-10">
        {sections.map((section, index) => (
          <div key={section.title} className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-8">
            <h2 className="type-section-title text-text-primary">
              <span className="mr-2 text-muted">{String(index + 1).padStart(2, "0")}</span>
              {section.title}
            </h2>
            <div className="space-y-3">
              {section.body.map((paragraph) => (
                <p key={paragraph.en} className="type-body text-text-primary">
                  <T v={paragraph} />
                </p>
              ))}
              {section.flow ? (
                <ol className="grid gap-5 pt-2 lg:grid-cols-3 lg:gap-6">
                  {section.flow.map((step, stepIndex) => (
                    <li key={step.label.en} className="relative border border-text-primary p-3">
                      <p className="type-card-summary font-semibold text-text-primary">
                        <span className="bg-primary px-1 text-black">
                          <T v={step.label} />
                        </span>
                      </p>
                      <p className="type-card-summary mt-2 text-text-primary">
                        <T v={step.text} />
                      </p>
                      {/* Parallel items are not a sequence, so they get no arrows. */}
                      {stepIndex > 0 && !section.parallel ? (
                        <span
                          aria-hidden="true"
                          className="absolute -top-5 left-1/2 text-sm lg:-left-5 lg:top-1/2 lg:-translate-y-1/2"
                        >
                          <span className="lg:hidden">↓</span>
                          <span className="hidden lg:inline">→</span>
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
