import { T, l } from "@/lib/i18n";
import type { Metadata } from "next";
import PublicationItem from "@/components/PublicationItem";
import { newsItems } from "@/data/news";
import { publications } from "@/data/publications";

export const metadata: Metadata = {
  title: "CV | Yerim Lee",
  description: "Education, experience, publications, awards, and news."
};

type Entry = { date: string; titleKo?: string; linesKo?: string[]; title: string; lines?: string[] };

const education: Entry[] = [
  {
    date: "2022.03 – 2027.02",
    titleKo: "이화여자대학교 융합콘텐츠학 학사",
    linesKo: ["벤처경영학 복수전공 · 철학·심리학 부전공"],
    title: "Ewha Womans University, B.S. in Content Convergence",
    lines: ["Double Major in Entrepreneurship · Minor in Psychology and Philosophy"]
  },
  {
    date: "2025.03 – 2025.08",
    titleKo: "베를린자유대학교 교환학생(철학) · 베를린공과대학교 학점 교류",
    linesKo: ["베를린자유대학교에서 철학 수업을 수강하고, 베를린공과대학교에서 Human Factors 학점을 교류했습니다."],
    title: "Freie Universitat Berlin (Exchange) / TU Berlin (Credit Exchange)",
    lines: ["Philosophy coursework at Freie Universitat Berlin and Human Factors credit exchange at TU Berlin."]
  }
];

const research: Entry[] = [
  {
    date: "2026.07 – Present",
    titleKo: "이화여자대학교 컴퓨터공학과 HCI LAB 학부연구생",
    linesKo: ["지도교수: 오유란 교수님", "배우의 창의적인 캐릭터 해석을 돕는 알고리즘 시스템을 개발하고 있습니다."],
    title: "Undergraduate Researcher, HCI LAB, Department of Computer Science and Engineering, Ewha Womans University",
    lines: [
      "Advisor: Prof. Uran Oh.",
      "Developing an algorithmic system to support actors' creative character interpretation."
    ]
  },
  {
    date: "2025.10 – 2026.06",
    titleKo: "삼성서울병원 소아응급의학과 연구원",
    linesKo: ["지도교수: 손명희 교수님", "소아-소셜로봇 상호작용에서 의료 참여를 높이기 위한 LLM 기반 연구를 수행했습니다."],
    title: "Research Associate, Department of Pediatric Emergency Medicine, Samsung Medical Center",
    lines: [
      "Advisor: Prof. Meong Hi Son.",
      "LLM-based research on pediatric-social robot interaction to enhance healthcare engagement."
    ]
  }
];

const leadership: Entry[] = [
  {
    date: "2024.03 – 2024.12",
    titleKo: "이화여자대학교 융합콘텐츠학과 학생회장",
    linesKo: ["4개 부서 20명의 학생회를 이끌며 예산과 행사 운영을 맡았습니다."],
    title: "Student Council President, Department of Content Convergence, Ewha Womans University",
    lines: ["Led 20 members across four functions, managing budgets and event operations."]
  }
];

const awards = [
  {
    date: "2025.04",
    textKo: "ACM CHI 2025 Student Design Competition 파이널리스트",
    text: "ACM CHI 2025 Student Design Competition Finalist"
  },
  {
    date: "2024.12",
    textKo: "XR Device Content Makeathon 정보통신산업진흥원장상(우수상)",
    text: "NIPA President's Award, XR Device Content Makeathon"
  },
  {
    date: "2022.12",
    textKo: "이화 소셜이코노미 스타트업 아카데미 Game Changer Award",
    text: "Game Changer Award, Ewha Social Economy Startup Academy"
  }
];

const skills = [
  { group: "Research & Analysis", items: "Interviews · Focus Groups · Usability Testing · Literature Review · Python · Google Sheets" },
  { group: "Design & Prototyping", items: "Figma · Adobe Photoshop · Adobe Illustrator · Adobe Aero" },
  { group: "Development & Technology", items: "Unity · TouchDesigner · Arduino · Ren'Py" },
  { group: "Marketing & Analytics", items: "Meta Ads · Meta Pixel · Amplitude" }
];

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div className="space-y-8">
      {entries.map((entry) => (
        <article key={`${entry.date}-${entry.title}`} className="space-y-1">
          <p className="type-timeline-date text-text-primary">{entry.date}</p>
          <div className="border-l border-border pl-5">
            <p className="type-timeline-main text-text-primary">
              <T v={l(entry.titleKo ?? entry.title, entry.title)} />
            </p>
            {(entry.lines ?? []).map((line, index) => (
              <p key={line} className="type-timeline-sub mt-1 text-text-primary">
                <T v={l(entry.linesKo?.[index] ?? line, line)} />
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

      <Section id="leadership" title="Leadership">
        <Timeline entries={leadership} />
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
              <span>
                <T v={l(award.textKo, award.text)} />
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills & Tools">
        <dl className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.group}>
              <dt className="type-timeline-main text-text-primary">{skill.group}</dt>
              <dd className="type-body text-text-primary">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="news" title="News">
        <div className="space-y-6">
          {newsItems.map((item) => (
            <article key={`${item.date}-${item.textKr}`} className="space-y-1">
              <p className="type-timeline-date text-text-primary">{item.date}</p>
              <div className="border-l border-border pl-5">
                <p className="type-timeline-main text-text-primary">
                  <T v={l(item.textKr, item.textEn)} />
                </p>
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
