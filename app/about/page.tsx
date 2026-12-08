import type { Metadata } from "next";
import Link from "next/link";
import { T, l, type L } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About | Yerim Lee",
  description: "Why Yerim Lee plans and designs services: curiosity about people and their possibilities."
};

type Image = { src: string; alt: string };

const chapters: { title: string; headline: L; body: L; quote?: string; images?: Image[] }[] = [
  {
    title: "Curiosity",
    headline: l("새로운 세계에 대한 호기심", "Curiosity about other worlds"),
    body: l(
      "어린 시절 로블록스에서 피자를 배달하고, 자연재해에서 살아남고, 아기를 돌보며 여러 삶을 살아 보았습니다. 애니메이션과 게임, 웹툰을 오래 즐기면서 궁금해졌습니다. 사람은 왜 어떤 세계와 캐릭터에 이토록 깊은 애정을 느낄까?",
      "As a child on Roblox I delivered pizzas, survived natural disasters, and looked after babies, trying on one life after another. Years of anime, games, and webtoons left me with a question: why do people come to love certain worlds and characters so deeply?"
    ),
    quote: "The worlds may be fictional, but what we feel in them is real."
  },
  {
    title: "Understanding",
    headline: l("사람에 대한 탐구", "Studying people"),
    body: l(
      "융합콘텐츠학을 전공하며 콘텐츠를 만들다가, 사람들이 제 의도와 다르게 경험하는 모습을 보았습니다. 감정과 인식, 행동을 더 깊이 이해하고 싶어 철학과 심리학을 공부했습니다. 삼성서울병원에서 아동과 소셜로봇의 상호작용을 연구하면서는, 그 이해가 실제 삶의 어려움에 닿을 수 있음을 알게 되었습니다.",
      "Making content as a Content Convergence major, I watched people experience it differently from what I had intended. I took up philosophy and psychology to understand emotion, perception, and behavior more deeply. Studying how children interact with a social robot at Samsung Medical Center, I saw that this understanding can reach real difficulties in life."
    ),
    images: [
      { src: "/images/coloring/gaenjigaeng-01-exhibit.jpg", alt: "갠지갱! 힙갱도사 납시오 전시 전경" },
      { src: "/images/coloring/train-01-play.jpg", alt: "위험한 열차 게임을 플레이하는 화면" }
    ]
  },
  {
    title: "Creation",
    headline: l("경험과 가치를 만드는 일", "Making experiences and value"),
    body: l(
      "게임, 인터랙티브 미디어, XR, AI 캐릭터, 피지컬 프로덕트까지 여러 매체로 경험을 만들었습니다. 좋은 경험이 계속되려면 가치가 확인되어야 한다고 생각해 벤처경영학을 함께 공부했고, 광고 실험과 투자 동향 조사, M&A 전략 프로젝트로 시장과 데이터를 다뤘습니다.",
      "I have made experiences in games, interactive media, XR, AI characters, and physical products. Believing a good experience lasts only if its value is tested, I also studied venture business, and worked with markets and data through ad experiments, investment research, and an M&A strategy project."
    ),
    images: [
      { src: "/images/fictory-grid.png", alt: "Nworld 화면" },
      { src: "/images/abit-thumb.jpg", alt: "abit 키링과 앱" },
      { src: "/images/le-petit-care-grid.png", alt: "Le Petit Care 화면" }
    ]
  }
];

const ctaClass = "type-cta underline underline-offset-4 text-text-primary";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="content-zone">
        <h1 className="page-title type-page-title text-text-primary">
          I&apos;ve always loved stepping into <span className="bg-primary px-1 text-black">other worlds</span>.
        </h1>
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
              <p className="type-body text-text-primary">
                <T v={chapter.body} />
              </p>
              {chapter.quote ? (
                <p className="type-brand border-l-4 border-primary pl-4 italic text-text-primary">{chapter.quote}</p>
              ) : null}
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
            </div>
          </li>
        ))}
      </ol>

      <section className="content-zone mt-16">
        <p className="page-title type-page-title text-text-primary">
          Designing for <span className="whitespace-nowrap bg-primary px-1 text-black">human possibilities</span>.
        </p>
        <p className="type-body mt-4 max-w-3xl text-text-primary">
          <T
            v={l(
              "콘텐츠, 헬스케어, AI, 금융 어느 분야에서든, 사람이 더 많은 가능성을 경험하게 하는 서비스를 만들고 싶습니다.",
              "In content, healthcare, AI, finance, or elsewhere, I want to make services that let people experience more of what is possible."
            )}
          />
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
