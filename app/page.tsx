import { T, l } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import Capabilities from "@/components/Capabilities";
import SelectedWork from "@/components/SelectedWork";
import TrackLinks from "@/components/TrackLinks";

const process = [
  {
    word: "Understand",
    body: l("사람들의 행동과 감정, 욕구를 이해합니다.", "Understand how people act, feel, and what they want."),
    skills: "User Research · Market Research · Data Analysis"
  },
  {
    word: "Imagine",
    body: l("발견한 인사이트를 새로운 서비스와 경험으로 구체화합니다.", "Shape insights into new services and experiences."),
    skills: "Service Planning · Concept Development · Storytelling"
  },
  {
    word: "Create",
    body: l("디지털과 물리적 매체를 활용해 아이디어를 실제 경험으로 만듭니다.", "Make ideas real in digital and physical media."),
    skills: "UX/UI · AI Interaction · Prototyping"
  },
  {
    word: "Refine",
    body: l("사용자의 반응과 데이터를 바탕으로 서비스와 경험을 고칩니다.", "Revise from what users do and what the data shows."),
    skills: "User Testing · Content Operations · Performance Analysis"
  }
];

const ctaClass = "type-cta underline underline-offset-4 text-text-primary";
const sectionClass = "content-zone mt-20 border-t border-border pt-14";

export default function HomePage() {
  return (
    <div className="page-shell">
      <section className="content-zone grid gap-10 xl:grid-cols-[288px_minmax(0,1fr)] xl:gap-14" aria-labelledby="hero">
        <div className="relative aspect-[3/4] w-32 self-start overflow-hidden border border-border/60 bg-white sm:w-56 xl:w-72">
          <Image src="/images/profile.JPG" alt="이예림 프로필 사진" fill className="object-cover" priority />
        </div>

        <div className="flex flex-col justify-center">
          <p className="type-section-title text-text-primary">Hi, I am Yerim.</p>
          <h1 id="hero" className="type-hero mt-2 text-text-primary">
            Service Planner &amp; Designer
          </h1>
          <p className="type-brand mt-3 text-text-primary">
            Designing for <span className="whitespace-nowrap bg-primary px-1 text-black">human possibilities</span>.
          </p>
          <p className="type-body mt-8 text-text-primary">
            <T
              v={l(
                "인간에 대한 호기심에서 출발하는 서비스 기획자입니다. 사람들의 감정과 행동을 탐구하고, 사용자 인사이트를 바탕으로 기술과 디자인, 비즈니스를 연결해 새로운 경험을 디자인합니다.",
                "I'm a service planner and designer driven by curiosity about people. I bring together research, design, technology, and business to create meaningful services and experiences."
              )}
            />
          </p>
          <div className="mt-6">
            <TrackLinks />
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-14" aria-labelledby="selected-work">
        <h2 id="selected-work" className="type-section-title scroll-mt-28 text-text-primary">
          Selected Work
        </h2>
        <SelectedWork />
        <p className="mt-10">
          <Link href="/work" className={ctaClass}>
            View all work
          </Link>
        </p>
      </section>

      <section className={sectionClass} aria-labelledby="capabilities">
        <h2 id="capabilities" className="type-section-title text-text-primary">
          Core Capabilities — Human × Design × Business
        </h2>
        <Capabilities />
      </section>

      <section className={sectionClass} aria-labelledby="how-i-work">
        <h2 id="how-i-work" className="type-section-title text-text-primary">
          How I Work
        </h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.word} className="border-t border-text-primary pt-3">
              <p className="type-section-title text-text-primary">
                <span className="mr-2 text-muted">{String(index + 1).padStart(2, "0")}</span>
                {step.word}
              </p>
              <p className="type-card-summary mt-2 text-text-primary">
                <T v={step.body} />
              </p>
              <p className="type-card-summary mt-2 text-muted">{step.skills}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={sectionClass} aria-labelledby="about-preview">
        <h2 id="about-preview" className="type-page-title text-text-primary">
          Curious about people. Driven to create.
        </h2>
        <p className="type-body mt-4 text-text-primary">
          <T v={l("인간에 대한 호기심에서 시작해 새로운 경험을 만들어갑니다.", "It starts with curiosity about people and becomes new experiences.")} />
        </p>
        <p className="type-card-summary mt-3 text-muted">
          Ewha Womans University · Samsung Medical Center Research Intern · ACM CHI 2025 Student Design Competition
          Finalist
        </p>
        <p className="mt-4">
          <Link href="/about" className={ctaClass}>
            About
          </Link>
        </p>
      </section>

      <section className={sectionClass} aria-labelledby="contact">
        <h2 id="contact" className="page-title type-page-title text-text-primary">
          Let&apos;s explore what&apos;s possible.
        </h2>
        <ul className="type-body mt-6 space-y-2 text-text-primary">
          <li>
            <a href="mailto:yerimisyerim@ewha.ac.kr" className="underline underline-offset-4">
              yerimisyerim@ewha.ac.kr
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/yayrim/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
              linkedin.com/in/yayrim
            </a>
          </li>
          <li>
            <a href="https://github.com/yeriming" target="_blank" rel="noreferrer" className="underline underline-offset-4">
              github.com/yeriming
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
