import type { Metadata } from "next";
import PublicationItem from "@/components/PublicationItem";
import { newsItems } from "@/data/news";
import { publications } from "@/data/publications";

export const metadata: Metadata = {
  title: "CV | Yerim Lee",
  description: "Education, experience, publications, awards, and news."
};

type Entry = { date: string; title: string; lines?: string[] };

const education: Entry[] = [
  {
    date: "2022.03 – 2027.02",
    title: "Ewha Womans University, B.S. in Content Convergence",
    lines: ["Double Major in Entrepreneurship · Minor in Psychology and Philosophy"]
  },
  {
    date: "2025.03 – 2025.08",
    title: "Freie Universitat Berlin (Exchange) / TU Berlin (Credit Exchange)",
    lines: ["Philosophy coursework at Freie Universitat Berlin and Human Factors credit exchange at TU Berlin."]
  }
];

const research: Entry[] = [
  {
    date: "2026.07 – Present",
    title: "Undergraduate Researcher, HCI LAB, Department of Computer Science and Engineering, Ewha Womans University",
    lines: [
      "Advisor: Prof. Uran Oh.",
      "Developing an algorithmic system to support actors' creative character interpretation."
    ]
  },
  {
    date: "2025.10 – 2026.06",
    title: "Research Associate, Department of Pediatric Emergency Medicine, Samsung Medical Center",
    lines: [
      "Advisor: Prof. Meong Hi Son.",
      "LLM-based research on pediatric-social robot interaction to enhance healthcare engagement."
    ]
  }
];

const awards = [
  { date: "2025.04", text: "ACM CHI 2025 Student Design Competition Finalist" },
  { date: "2024.12", text: "Minister of Science and ICT Award, XR Device Content Makeathon" },
  { date: "2022.12", text: "Game Changer Award, Ewha Social Economy Startup Academy" }
];

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div className="space-y-8">
      {entries.map((entry) => (
        <article key={`${entry.date}-${entry.title}`} className="space-y-1">
          <p className="type-timeline-date text-text-primary">{entry.date}</p>
          <div className="border-l border-border pl-5">
            <p className="type-timeline-main text-text-primary">{entry.title}</p>
            {entry.lines?.map((line) => (
              <p key={line} className="type-timeline-sub mt-1 text-text-primary">
                {line}
              </p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="content-zone mt-16 scroll-mt-28 border-t border-border pt-14">
      <div className="content-grid-main gap-8 md:gap-14">
        <div className="md:pt-1">
          <h2 className="type-section-title text-text-primary">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function CvPage() {
  const sortedPublications = [...publications].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">CV</h1>
      </section>

      <Section id="education" title="Education">
        <Timeline entries={education} />
      </Section>

      <Section id="research" title="Research Experience">
        <Timeline entries={research} />
      </Section>

      <Section id="publications" title="Publications">
        <div className="space-y-5">
          {sortedPublications.map((publication) => (
            <PublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </Section>

      <Section id="awards" title="Awards & Honors">
        <ul className="type-body space-y-3 text-text-primary">
          {awards.map((award) => (
            <li key={award.text} className="flex gap-3">
              <span className="type-timeline-date w-20 shrink-0">{award.date}</span>
              <span>{award.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="news" title="News">
        <div className="space-y-6">
          {newsItems.map((item) => (
            <article key={`${item.date}-${item.textKr}`} className="space-y-1">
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
        </div>
      </Section>
    </div>
  );
}
