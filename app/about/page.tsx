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
            I design ways to step into the <span className="bg-primary px-1 text-black">worlds you love</span>.
          </h1>
          <div className="type-body mt-6 w-full max-w-3xl space-y-8 text-text-primary">
            <div className="space-y-4">
              <p>
                허구인 줄 알면서도 그 세계에 진심이 되는 순간을 좋아합니다. 세계가 허구여도 그 안에서 느끼는 감정은
                진짜라고 믿습니다.
              </p>
              <p>
                저는 AI 캐릭터가 단순한 대화 상대를 넘어 사용자가 사랑하는 세계의 일부가 되는 경험을 만듭니다.
                캐릭터가 우리의 이야기를 기억하고, 팬이 이야기를 소비하는 데 그치지 않고 직접 연출할 때, 사람들은 그
                세계에서 새로운 자신을 발견합니다. 그 순간을 위해 사람들이 무엇에 몰입하는지 이해하고, 경험으로
                기획하고, 직접 만듭니다.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                I love the moment when someone takes a fictional world seriously, knowing it is fictional. The world may
                be made up, but the feelings inside it are real.
              </p>
              <p>
                I create experiences where an AI character becomes more than a conversation partner and turns into part
                of the world people love. When a character remembers our story, and fans direct it instead of only
                consuming it, people discover a new version of themselves there. For that moment, I study what draws
                people in, plan the experience, and build it.
              </p>
            </div>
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
                  Advisor: Prof. Uran Oh.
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
