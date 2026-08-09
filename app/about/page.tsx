"use client";

import Image from "next/image";

export default function AboutPage() {
  const profileSrc = "/images/profile.JPG";

  return (
    <div className="page-shell">
      <section className="content-zone content-grid-main gap-12 md:gap-14">
        <aside className="flex items-start justify-start p-1 md:p-2">
          <div className="relative aspect-[3/4] w-56 sm:w-64 md:w-72">
            <div className="absolute inset-0 overflow-hidden border border-border/60 bg-white">
              <Image src={profileSrc} alt="Yerim Lee profile photo" fill className="object-cover" priority />
            </div>
          </div>
        </aside>

        <div className="flex flex-col justify-center md:pt-1">
          <h1 className="page-title type-page-title text-text-primary">
            Hi, I am Yerim.
            <br />
            I design <span className="bg-primary px-1 text-black">human-centered AI</span> experiences.
          </h1>
          <div className="type-body mt-6 w-full max-w-3xl space-y-4 text-text-primary">
            <p>
              저는 AI를 더 인간 중심적이고, 이해 가능하며, 정서적으로 의미 있는 경험으로 만드는 인터랙션 디자이너입니다.
              디자인 리서치, 경험 전략, 프로토타이핑을 바탕으로 사용자가 이해하고 신뢰하며 몰입할 수 있는 AI 상호작용을
              설계하며, 헬스케어, 소셜 로봇, XR 영역에서 복잡한 기술을 직관적인 사용자 여정, 인터페이스, 그리고 서사적
              경험으로 번역하는 작업을 하고 있습니다.
            </p>
            <p>
              I am an interaction designer exploring how AI can become more human-centered, legible, and emotionally
              meaningful in everyday life. My work combines design research, experience strategy, and prototyping to
              shape AI interactions that people can understand, trust, and engage with. Across healthcare, social
              robotics, and XR, I translate complex technologies into intuitive user journeys, tangible interfaces, and
              thoughtful narratives.
            </p>
          </div>
        </div>
      </section>
      
      <section className="content-zone mt-16 border-t border-border pt-14">
        <div className="content-grid-main gap-8 md:gap-14">
          <div className="md:pt-1">
            <h2 className="type-section-title text-text-primary">Experience</h2>
          </div>
          <div className="space-y-8">
            <article className="timeline-row">
              <p className="type-timeline-date text-text-primary">2026.07 – Present</p>
              <div className="border-l border-border pl-5">
                <p className="type-timeline-main text-text-primary">
                  Undergraduate Researcher, HCI LAB, Department of Computer Science and Engineering, Ewha Womans University
                </p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  Advisor: Prof. Youran Oh.
                </p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  Developing an algorithmic system to support actors&apos; creative character interpretation.
                </p>
              </div>
            </article>
            <article className="timeline-row">
              <p className="type-timeline-date text-text-primary">2025.10 – 2026.06</p>
              <div className="border-l border-border pl-5">
                <p className="type-timeline-main text-text-primary">
                  Research Associate, Department of Pediatric Emergency Medicine, Samsung Medical Center
                </p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  Advisor: Prof. Meong Hi Son.
                </p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  LLM-based research on pediatric-social robot interaction to enhance healthcare engagement.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="content-zone mt-16 border-t border-border pt-14 scroll-mt-28">
        <div className="content-grid-main gap-8 md:gap-14">
          <div className="md:pt-1">
            <h2 className="type-section-title text-text-primary">Education</h2>
          </div>
          <div className="space-y-8">
            <article className="timeline-row">
              <p className="type-timeline-date text-text-primary">2022.03 – 2027.02</p>
              <div className="border-l border-border pl-5">
                <p className="type-timeline-main text-text-primary">Ewha Womans University, B.S. in Content Convergence</p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  Double Major in Entrepreneurship · Minor in Psychology and Philosophy
                </p>
              </div>
            </article>

            <article className="timeline-row">
              <p className="type-timeline-date text-text-primary">2025.03 – 2025.08</p>
              <div className="border-l border-border pl-5">
                <p className="type-timeline-main text-text-primary">Freie Universitat Berlin (Exchange) / TU Berlin (Credit Exchange)</p>
                <p className="type-timeline-sub mt-1 text-text-primary">
                  Philosophy coursework at Freie Universitat Berlin and Human Factors credit exchange at TU Berlin.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
