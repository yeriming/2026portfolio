import Image from "next/image";
import Link from "next/link";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";
import { workMeta } from "@/data/work";

const explore = [
  {
    word: "Immersion",
    line: "Stepping into new worlds",
    body: "새로운 세계에 몰입하고, 그 안에서 다른 나를 발견하는 경험.",
    links: [
      { label: "위험한 열차", slug: "train-of-danger" },
      { label: "갠지갱! 힙갱도사 납시오", slug: "gaenjigaeng-hipgaeng-dosa" },
      { label: "전심전력 청춘만찬", slug: "jeonsim-cheongchun-manchan" }
    ]
  },
  {
    word: "Connection",
    line: "Building meaningful relationships",
    body: "캐릭터와 AI, 허구의 존재와 맺은 관계가 현실의 감정에 닿는 순간.",
    links: [
      { label: "Samsung Medical Center — Social Robot", slug: "samsung-hospital" },
      { label: "Le Petit Care", slug: "le-petit-care" }
    ]
  },
  {
    word: "Agency",
    line: "Creating your own story",
    body: "소비자에서 이야기를 직접 만드는 사람으로.",
    links: [{ label: "Nworld", slug: "fictory" }]
  }
];

const process = [
  {
    word: "Understand",
    body: "사람들의 행동과 감정, 욕구를 이해합니다.",
    skills: "User Research · Market Research · Data Analysis"
  },
  {
    word: "Imagine",
    body: "발견한 인사이트를 새로운 콘텐츠와 서비스 경험으로 구체화합니다.",
    skills: "Content Planning · Storytelling · Service Design"
  },
  {
    word: "Create",
    body: "디지털과 물리적 매체로 아이디어를 실제 경험으로 구현합니다.",
    skills: "UX/UI · AI Interaction · Prototyping"
  },
  {
    word: "Refine",
    body: "사용자의 반응과 데이터를 바탕으로 경험을 지속적으로 개선합니다.",
    skills: "User Testing · Content Operations · Performance Analysis"
  }
];

const ctaClass = "type-cta underline underline-offset-4 text-text-primary";

export default function HomePage() {
  const featured = projects
    .filter((project) => workMeta[project.slug]?.featured)
    .sort((a, b) => (workMeta[a.slug].featured ?? 0) - (workMeta[b.slug].featured ?? 0));

  return (
    <div className="page-shell">
      <section className="content-zone content-grid-main gap-12 md:gap-14" aria-labelledby="hero">
        <aside className="flex items-start justify-start p-1 md:p-2">
          <div className="relative aspect-[3/4] w-56 sm:w-64 md:w-72">
            <div className="absolute inset-0 overflow-hidden border border-border/60 bg-white">
              <Image src="/images/profile.JPG" alt="Yerim Lee profile photo" fill className="object-cover" priority />
            </div>
          </div>
        </aside>

        <div className="flex flex-col justify-center md:pt-1">
          <h1 id="hero" className="page-title type-page-title text-text-primary">
            Hi, I am Yerim.
            <br />
            I design ways to step into the <span className="bg-primary px-1 text-black">worlds you love</span>.
          </h1>
          <div className="type-body mt-6 max-w-3xl space-y-6 text-text-primary">
            <p>
              사람들이 무엇에 마음을 빼앗기고, 어떻게 자신만의 이야기를 만들어가는지 탐구합니다. 인간에 대한 이해를
              바탕으로 콘텐츠와 기술의 경계를 넘나들며 새로운 경험을 설계합니다.
            </p>
            <p>
              I&apos;m curious about what captivates people and how they make stories their own. Grounded in an
              understanding of human experience, I design across the boundaries of content and technology.
            </p>
          </div>
          <p className="type-timeline-date mt-6 text-text-primary">
            AI Experience · Content &amp; Service Planning · Human–AI Interaction
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/work" className={ctaClass}>
              View Selected Work →
            </Link>
            <Link href="/about" className={ctaClass}>
              About Me →
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-14" aria-labelledby="selected-work">
        <h2 id="selected-work" className="type-section-title text-text-primary">
          Selected Work
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {featured.map((project) => (
            <WorkCard key={project.slug} project={project} meta={workMeta[project.slug]} size="large" />
          ))}
        </div>
        <p className="mt-10">
          <Link href="/work" className={ctaClass}>
            View all work →
          </Link>
        </p>
      </section>

      <section className="content-zone mt-20 border-t border-border pt-14" aria-labelledby="explore">
        <h2 id="explore" className="type-section-title text-text-primary">
          What I Explore
        </h2>
        <div className="mt-6 space-y-10">
          {explore.map((item) => (
            <div key={item.word} className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="type-page-title text-text-primary">{item.word}</p>
                <p className="type-meta text-text-primary">{item.line}</p>
              </div>
              <div>
                <p className="type-body text-text-primary">{item.body}</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  {item.links.map((link) => (
                    <li key={link.slug}>
                      <Link
                        href={`/projects/${link.slug}`}
                        className="type-meta text-text-primary underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="content-zone mt-20 border-t border-border pt-14" aria-labelledby="how-i-work">
        <h2 id="how-i-work" className="type-section-title text-text-primary">
          How I Work
        </h2>
        <ol className="mt-6 space-y-8">
          {process.map((step, index) => (
            <li key={step.word} className="grid gap-1 md:grid-cols-[220px_1fr] md:gap-10">
              <p className="type-section-title text-text-primary">
                <span className="mr-3 type-meta">{String(index + 1).padStart(2, "0")}</span>
                {step.word}
              </p>
              <div>
                <p className="type-body text-text-primary">{step.body}</p>
                <p className="type-meta mt-1 text-text-primary">{step.skills}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-zone mt-20 border-t border-border pt-14" aria-labelledby="more-about-me">
        <h2 id="more-about-me" className="type-section-title text-text-primary">
          A Little More About Me
        </h2>
        <p className="type-page-title mt-4 text-text-primary" style={{ wordBreak: "keep-all" }}>
          콘텐츠를 사랑하는 사람에서,
          <br />
          누군가가 사랑할 세계를 만드는 사람으로.
        </p>
        <p className="type-body mt-4 max-w-3xl text-text-primary">
          어린 시절 로블록스에서 매번 다른 삶을 살아 보던 아이는, 지금 누군가가 새로운 세계에 들어갈 수 있는 길을
          설계합니다.
        </p>
        <p className="type-meta mt-4 text-text-primary">
          Ewha Womans University · Samsung Medical Center · ACM CHI 2025 Student Design Competition Finalist
        </p>
        <p className="mt-4">
          <Link href="/about" className={ctaClass}>
            About →
          </Link>
        </p>
      </section>

      <section className="content-zone mt-20 border-t border-border pt-14" aria-labelledby="contact">
        <h2 id="contact" className="page-title type-page-title text-text-primary">
          Let&apos;s make something worth getting lost in.
        </h2>
        <ul className="type-body mt-6 space-y-2 text-text-primary">
          <li>
            <a href="mailto:yerimisyerim@ewha.ac.kr" className="underline underline-offset-4">
              yerimisyerim@ewha.ac.kr
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/yayrim/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              linkedin.com/in/yayrim
            </a>
          </li>
          <li>
            <a
              href="https://github.com/yeriming"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              github.com/yeriming
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
