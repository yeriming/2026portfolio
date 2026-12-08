import { T, l } from "@/lib/i18n";
import Link from "next/link";

const capabilities = [
  {
    name: "Human",
    headline: l("인간을 이해하는 힘", "Understanding people"),
    body: l("사람들의 감정, 행동, 욕구와 경험을 이해합니다.", "Reading people's emotions, behavior, wants, and experiences."),
    base: l("철학 · 심리학 · HCI", "Philosophy · Psychology · HCI"),
    skills: "User Research · Behavioral Observation · Qualitative Research · User Testing · Insight Synthesis",
    projects: [
      { slug: "samsung-hospital", label: "Samsung Medical Center", use: l("아동의 반응을 관찰하고 평가", "Observed and assessed children's responses") },
      { slug: "le-petit-care", label: "Le Petit Care", use: l("인터뷰 인사이트 정리", "Synthesized interview insights") },
      { slug: "xreal-xmc-uxr-lab", label: "Xnode", use: l("협업의 어려움을 조사", "Studied collaboration pain points") },
      { slug: "vpt-robot", label: "Visual Perspective Taking", use: l("실험으로 관점 수용 확인", "Tested perspective taking by experiment") }
    ]
  },
  {
    name: "Design",
    headline: l("경험을 디자인하고 구현하는 힘", "Designing and building experiences"),
    body: l("사용자 인사이트를 구체적인 서비스와 프로덕트 경험으로 만듭니다.", "Turning user insight into concrete services and products."),
    base: l("융합콘텐츠학 · 인터랙션 디자인 · UX 디자인", "Content Convergence · Interaction Design · UX Design"),
    skills:
      "Service Planning · UX/UI Design · Interaction Design · AI Experience Design · Prototyping · Content Planning",
    projects: [
      { slug: "fictory", label: "Nworld", use: l("장면 연출 흐름과 화면 디자인", "Designed scene-directing flows and screens") },
      { slug: "abit", label: "abit", use: l("키링과 앱 프로토타입 제작", "Built the keyring and app prototype") },
      { slug: "le-petit-care", label: "Le Petit Care", use: l("이야기 기반 치료 흐름 디자인", "Designed a story-based care flow") },
      { slug: "sophybara", label: "SophyBARA", use: l("토론 인터랙션 구조 디자인", "Designed the debate interaction") }
    ]
  },
  {
    name: "Business",
    headline: l("가치를 발견하고 검증하는 힘", "Finding and testing value"),
    body: l("사용자 가치와 시장의 요구를 연결하고, 데이터로 방향을 검토합니다.", "Linking user value to market need and checking direction with data."),
    base: l("벤처경영학", "Venture Business"),
    skills:
      "Market Research · Competitive Analysis · Data Analysis · KPI Definition · Experiment Design · Performance Marketing",
    projects: [
      { slug: "romanticeuro-ads", label: "RomanticEuro", use: l("KPI를 정하고 광고 실험", "Set KPIs and ran ad experiments") },
      { slug: "xreal-xmc-uxr-lab", label: "Xnode", use: l("사용 기록으로 개선 우선순위 검토", "Prioritized fixes from usage logs") },
      { slug: "fictory", label: "Nworld", use: l("경쟁 서비스 분석", "Analyzed competing services") }
    ]
  }
];

export default function Capabilities() {
  return (
    <div className="mt-6">
      <div className="grid gap-10 lg:grid-cols-3 lg:gap-0">
        {capabilities.map((item, index) => (
          <div
            key={item.name}
            className={`border-t-2 border-text-primary pt-4 lg:pr-6 ${index > 0 ? "lg:border-l lg:border-l-border lg:pl-6" : ""}`}
          >
            <h3 className="type-page-title text-text-primary">{item.name}</h3>
            <p className="type-card-title text-text-primary">
              <T v={item.headline} />
            </p>
            <p className="type-card-summary mt-2 text-text-primary">
              <T v={item.body} />
            </p>
            <p className="type-card-summary mt-3 text-muted">
              <T v={item.base} />
            </p>
            <p className="type-card-summary mt-2 text-muted">{item.skills}</p>
            <ul className="mt-4 space-y-2">
              {item.projects.map((project) => (
                <li key={project.slug} className="type-card-summary text-text-primary">
                  <Link href={`/projects/${project.slug}`} className="font-semibold underline underline-offset-4">
                    {project.label}
                  </Link>
                  <span className="block">
                    <T v={project.use} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* The three columns drain into one job: the diagram's point. */}
      <div aria-hidden="true" className="mt-6 hidden h-8 grid-cols-3 lg:grid">
        <span className="ml-[50%] border-b border-l border-text-primary" />
        <span className="relative border-b border-text-primary">
          <span className="absolute left-1/2 top-0 h-full border-l border-text-primary" />
        </span>
        <span className="mr-[50%] border-b border-r border-text-primary" />
      </div>
      <p className="type-section-title mt-6 bg-primary px-4 py-3 text-center text-black lg:mt-0">
        Service Planning &amp; Design
        <span className="type-card-summary block font-normal">
          <T v={l("이해한 것을 디자인하고, 가치를 확인하는 하나의 일", "One job: design from understanding, then test the value")} />
        </span>
      </p>
    </div>
  );
}
