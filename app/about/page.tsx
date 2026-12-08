import type { Metadata } from "next";
import Link from "next/link";
import { T, l, type L } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About | Yerim Lee",
  description: "Why Yerim Lee plans and designs services: curiosity about people and their possibilities."
};

type Image = { src: string; alt: string };

const chapters: { title: string; headline: L; body: L[]; images?: Image[] }[] = [
  {
    title: "Curiosity",
    headline: l("새로운 세계에 대한 호기심", "Curiosity about other worlds"),
    body: [
      l("어린 시절 로블록스에서 피자를 배달하고, 자연재해에서 살아남고, 아기를 돌보며 여러 삶을 살아 보았습니다.", "As a child on Roblox I delivered pizzas, survived natural disasters, and looked after babies, trying on one life after another."),
      l("애니메이션과 게임, 웹툰, 일본 서브컬처를 오래 즐기면서 궁금해졌습니다. 사람은 왜 어떤 세계와 캐릭터에 이토록 깊은 애정을 느낄까?", "Years of anime, games, webtoons, and Japanese subculture left me with a question: why do people come to love certain worlds and characters so deeply?")
    ]
  },
  {
    title: "Understanding",
    headline: l("인간에 대한 탐구", "Studying people"),
    body: [
      l("융합콘텐츠학을 전공하며 콘텐츠를 직접 만들었고, 사람들이 제가 의도한 것과 다르게 경험하는 모습을 보았습니다.", "Making content as a Content Convergence major, I watched people experience it differently from what I had intended."),
      l("사람의 감정과 인식, 행동을 더 깊이 이해하고 싶어 철학과 심리학을 공부했습니다.", "I took up philosophy and psychology to understand emotion, perception, and behavior more deeply.")
    ],
    images: [
      { src: "/images/coloring/gaenjigaeng-01-exhibit.jpg", alt: "갠지갱! 힙갱도사 납시오 전시 전경" },
      { src: "/images/coloring/train-01-play.jpg", alt: "위험한 열차 게임을 플레이하는 화면" }
    ]
  },
  {
    title: "Creation",
    headline: l("이해를 경험으로 구현하기", "Turning understanding into experience"),
    body: [
      l("게임, 인터랙티브 미디어, XR, AI 캐릭터, 피지컬 프로덕트까지 여러 매체로 경험을 만들었습니다.", "I have made experiences in games, interactive media, XR, AI characters, and physical products."),
      l("제 관심은 기술 자체보다, 그 기술로 사람이 무엇을 경험할 수 있는가에 있습니다.", "What interests me is less the technology than what people can experience through it.")
    ],
    images: [
      { src: "/images/fictory-grid.png", alt: "Nworld 화면" },
      { src: "/images/abit-thumb.jpg", alt: "abit 키링과 앱" },
      { src: "/images/le-petit-care-grid.png", alt: "Le Petit Care 화면" }
    ]
  },
  {
    title: "Impact",
    headline: l("경험이 실제 삶에 닿는 지점", "Where experience meets real life"),
    body: [
      l("삼성서울병원에서 아동과 소셜로봇의 상호작용을 연구하며, 경험 디자인이 실제 삶의 어려움과 이어질 수 있음을 알게 되었습니다.", "Studying how children interact with a social robot at Samsung Medical Center, I saw that experience design can reach real difficulties in life."),
      l("벤처경영학 수업과 서비스 기획, 마케팅 프로젝트에서는 사용자 가치와 비즈니스 가치를 연결하고 데이터로 확인하는 방법을 배웠습니다.", "Venture business courses and service and marketing projects taught me to connect user value with business value and check it with data.")
    ]
  },
  {
    title: "Possibilities",
    headline: l("인간의 가능성을 넓히기", "Widening human possibilities"),
    body: [
      l("지금은 사람에 대한 이해를 바탕으로 기술과 디자인, 비즈니스를 연결하는 서비스 기획자이자 디자이너를 지향합니다.", "Today I aim to be a service planner and designer who connects technology, design, and business on the basis of understanding people."),
      l("콘텐츠, 헬스케어, AI, 금융 등 어느 산업이든 사람이 더 많은 가능성을 경험하도록 돕는 서비스에 관심이 있습니다.", "In content, healthcare, AI, finance, or elsewhere, I care about services that let people experience more of what is possible.")
    ]
  }
];

const possibilities = [
  { field: l("콘텐츠", "Content"), text: l("새로운 세계와 자신의 모습을 경험할 가능성", "To experience new worlds and new selves") },
  { field: l("헬스케어", "Healthcare"), text: l("질병과 치료로 제한된 경험을 새롭게 구성할 가능성", "To remake experiences narrowed by illness and treatment") },
  { field: l("금융", "Finance"), text: l("자신의 삶과 미래를 이해하고 주도적으로 선택할 가능성", "To understand your life and future and choose for yourself") },
  { field: l("AI·기술", "AI & Tech"), text: l("기존에는 어려웠던 행동과 관계, 경험을 실현할 가능성", "To realize actions, relationships, and experiences once out of reach") }
];

const ctaClass = "type-cta underline underline-offset-4 text-text-primary";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">
          I&apos;ve always loved stepping into <span className="bg-primary px-1 text-black">other worlds</span>.
        </h1>
        <p className="type-brand mt-4 text-muted">I design ways to step into the worlds you love.</p>
      </section>

      <ol className="mt-16 border-t border-border">
        {chapters.map((chapter, index) => (
          <li key={chapter.title} className="grid gap-4 border-b border-border py-12 md:grid-cols-[220px_1fr] md:gap-10">
            <div>
              <p className="type-meta text-muted">Chapter {String(index + 1).padStart(2, "0")}</p>
              <h2 className="type-section-title text-text-primary">{chapter.title}</h2>
              <p className="type-card-summary text-text-primary">
                <T v={chapter.headline} />
              </p>
            </div>
            <div className="max-w-3xl space-y-3">
              {chapter.body.map((paragraph) => (
                <p key={paragraph.en} className="type-body text-text-primary">
                  <T v={paragraph} />
                </p>
              ))}
              {chapter.images ? (
                <div className={`grid gap-3 pt-2 ${chapter.images.length === 3 ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
                  {chapter.images.map((image) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={`w-full object-cover ${chapter.images?.length === 3 ? "aspect-square" : "aspect-[4/3]"}`}
                    />
                  ))}
                </div>
              ) : null}
              {chapter.title === "Possibilities" ? (
                <dl className="pt-3">
                  {possibilities.map((item) => (
                    <div key={item.field.en} className="grid grid-cols-[90px_1fr] gap-4 border-t border-border py-2">
                      <dt className="type-card-summary font-semibold text-text-primary">
                        <T v={item.field} />
                      </dt>
                      <dd className="type-card-summary text-text-primary">
                        <T v={item.text} />
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <section className="content-zone mt-16">
        <p className="page-title type-page-title text-text-primary">
          <span className="bg-primary px-1 text-black">The worlds may be fictional,</span>
          <br />
          but what we feel in them is real.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/work" className={ctaClass}>
            View Work
          </Link>
          <Link href="/cv" className={ctaClass}>
            CV
          </Link>
        </div>
      </section>
    </div>
  );
}
