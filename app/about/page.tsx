import Image from "next/image";
import Link from "next/link";

const stories = [
  {
    no: "01",
    title: "Living Other Lives",
    body: "어린 시절 로블록스에서 피자를 배달하고, 자연재해에서 살아남고, 아기를 돌보며 매번 새로운 삶을 경험했습니다. 로블록스는 내가 어떤 사람이 될 수 있는지 탐색하는 수많은 가능세계였습니다.",
    images: [] as { src: string; alt: string }[]
  },
  {
    no: "02",
    title: "Loving Fictional Worlds",
    body: "애니메이션과 게임, 일본 서브컬처를 즐기며 허구의 세계에 애정을 느꼈고, 팬덤을 통해 그 세계가 새로운 관계와 창작으로 확장되는 경험을 했습니다.",
    images: []
  },
  {
    no: "03",
    title: "Understanding Why We Care",
    body: "융합콘텐츠학을 공부하며 콘텐츠를 직접 제작했고, 인간이 무엇에 애정을 느끼고 몰입하는지 이해하기 위해 철학과 심리학을 부전공했습니다.",
    images: [
      { src: "/images/coloring/gaenjigaeng-01-exhibit.jpg", alt: "갠지갱! 힙갱도사 납시오 전시 전경" },
      { src: "/images/coloring/train-01-play.jpg", alt: "위험한 열차 게임 화면" }
    ]
  },
  {
    no: "04",
    title: "Creating Worlds for Others",
    body: "게임, 인터랙티브 미디어, XR, AI 캐릭터, 피지컬 프로덕트 등 다양한 매체를 통해 누군가가 새로운 세계에 들어가 자신만의 경험을 만들어갈 수 있도록 설계하고 있습니다.",
    images: [
      { src: "/images/fictory-grid.png", alt: "Nworld" },
      { src: "/images/abit-grid.png", alt: "abit" },
      { src: "/images/le-petit-care-grid.png", alt: "Le Petit Care" }
    ]
  }
];

const ctaClass = "type-cta underline underline-offset-4 text-text-primary";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="content-zone content-grid-main gap-12 md:gap-14">
        <aside className="flex items-start justify-start p-1 md:p-2">
          <div className="relative aspect-[3/4] w-56 sm:w-64 md:w-72">
            <div className="absolute inset-0 overflow-hidden border border-border/60 bg-white">
              <Image src="/images/profile.JPG" alt="Yerim Lee profile photo" fill className="object-cover" priority />
            </div>
          </div>
        </aside>

        <div className="flex flex-col justify-center md:pt-1">
          <h1 className="page-title type-page-title text-text-primary">
            I&apos;ve always loved stepping into{" "}
            <span className="bg-primary px-1 text-black">other worlds</span>.
          </h1>
        </div>
      </section>

      <section className="mt-16 space-y-16 border-t border-border pt-14">
        {stories.map((story) => (
          <article key={story.no} className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
            <div>
              <p className="type-meta text-text-primary">{story.no}</p>
              <h2 className="type-section-title text-text-primary">{story.title}</h2>
            </div>
            <div>
              <p className="type-body max-w-3xl text-text-primary">{story.body}</p>
              {story.images.length > 0 ? (
                <div
                  className={`mt-5 grid gap-3 ${story.images.length === 3 ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}
                >
                  {story.images.map((image) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={`w-full object-cover ${story.images.length === 3 ? "aspect-square" : "aspect-[4/3]"}`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </section>

      <section className="content-zone mt-20 border-t border-border pt-14">
        <p className="page-title type-page-title text-text-primary">
          <span className="bg-primary px-1 text-black">The worlds may be fictional,</span> but what we feel in them is
          real.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/work" className={ctaClass}>
            View Work →
          </Link>
          <Link href="/cv" className={ctaClass}>
            CV →
          </Link>
        </div>
      </section>
    </div>
  );
}
