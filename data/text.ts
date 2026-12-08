import { l, type L } from "@/lib/i18n";

export type FlowStep = { label: L; text: L };
export type CaseSection = { title: string; body: L[]; flow?: FlowStep[]; parallel?: boolean };

export type ProjectText = {
  title: L;
  type: L;
  oneLiner: L;
  role: L;
  team?: L;
  contributions?: L[];
  tools?: string[];
  outcomes?: L[];
  /** Card highlight. */
  highlight?: L;
  /** Long description, only for projects without a case study. */
  summary?: L;
  caseStudy?: CaseSection[];
};

const same = (value: string) => l(value, value);
const step = (ko: string, en: string, textKo: string, textEn: string): FlowStep => ({
  label: l(ko, en),
  text: l(textKo, textEn)
});

const CONTEXT = "Context & Challenge";
const RESEARCH = "Research & Insights";
const STRATEGY = "Strategy & Concept";
const DESIGN = "Design & Implementation";
const OUTCOME = "Validation & Outcomes";
const REFLECTION = "Reflection";

export const projectText: Record<string, ProjectText> = {
  fictory: {
    title: l("Nworld: 웹툰 팬을 위한 AI 2차 창작 플랫폼", "Nworld: An AI Fan-Creation Platform for Webtoon Fans"),
    type: l("UI 디자인 수업 · 서비스 기획안", "UI design course · Service concept"),
    oneLiner: l(
      "웹툰 팬이 AI 캐릭터와 장면을 직접 연출하고 공유하는 2차 창작 플랫폼 기획안",
      "A concept for webtoon fans to direct scenes with AI characters and share them"
    ),
    role: l("서비스 기획, UX/UI 디자인", "Service planning, UX/UI design"),
    team: l("4인 팀", "4 members"),
    contributions: [
      l("팬 행동 인사이트 정리", "Fan behavior insights"),
      l("장면 연출 흐름 디자인", "Scene-directing flows"),
      l("캐릭터 에이전트 인터랙션", "Character-agent interaction"),
      l("모바일 화면 전략", "Mobile interface strategy")
    ],
    tools: ["Figma"],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "캐릭터 AI 앱은 2차 창작에 쓰이곤 하지만, 원작 캐릭터로 원하는 이야기를 만들고 같은 팬과 나누도록 만들어진 곳은 아니었습니다.",
            "Fans already use character AI apps for fan creation, but those apps were not built for making your own story with original characters and sharing it with fellow fans."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "AI 채팅 서비스와 웹툰 IP의 흐름을 조사해 사용자 니즈 5가지와 페르소나 3명으로 정리했습니다. 다른 팬의 연출물에서 새 작품과 캐릭터를 발견하려는 니즈는 디자인 도중에 더했습니다.",
            "We studied AI chat services and webtoon IP trends and distilled five user needs and three personas. A fifth need, discovering new titles through other fans' scenes, emerged while designing."
          )
        ]
      },
      {
        title: STRATEGY,
        body: [
          l(
            "팬을 원작 세계를 다시 짜는 연출자로 보고, 이야기의 주도권을 사용자에게 두었습니다.",
            "We treated the fan as a director who recomposes the original world, and kept the lead with the user."
          )
        ],
        flow: [
          step("소환", "Summon", "원작 캐릭터를 원하는 버전으로 불러오기", "Call up the version of a character you want"),
          step("연출", "Direct", "장면과 대화를 직접 이끌기", "Lead the scene and the dialogue"),
          step("순환", "Share", "결과물을 나누고 원작으로 다시 연결", "Share it and return to the original work")
        ]
      },
      {
        title: DESIGN,
        body: [
          l(
            "핵심 기능 9가지를 홈, 피드, 채팅, 라이브러리, 프로필의 5개 탭에 배치하고 Figma로 화면 흐름을 만들었습니다. 기획안과 UI 디자인 단계의 결과물이며, 개발하거나 출시한 서비스는 아닙니다.",
            "Nine core features were arranged across five tabs (Home, Feed, Chat, Library, Profile) with screen flows in Figma. This is a concept and UI design, not a built or launched service."
          )
        ]
      }
    ]
  },
  abit: {
    title: l("abit: 맥락 기반 블로그 소재 제공 서비스", "abit: A Context-Based Blog Material Service"),
    type: l("융합콘텐츠캡스톤디자인 · 피지컬 프로덕트", "Capstone design · Physical product"),
    oneLiner: l(
      "스쳐 지나간 일상을 블로그 소재로 만들어 주는 AI 키링과 앱",
      "An AI keyring and app that turn passing moments into material for your blog"
    ),
    role: l("UX 기획, UI 디자인, 프로토타입·디자인 시스템 제작", "UX planning, UI design, prototype and design system"),
    team: l("개인 프로젝트", "Solo project"),
    tools: ["Figma", "Arduino", "Claude Code", "Amplitude"],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "일상을 기억하고 싶은 20대 여성 블로거는 느낀 것을 사진이나 메모로 남깁니다. 하지만 글을 쓰려고 기록을 다시 보면 그때의 생각과 감정이 떠오르지 않습니다.",
            "Women in their twenties who blog to remember their days save photos and notes. When they return to write, the thoughts and feelings of the moment no longer come back."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "20대 여성 30명 설문에서 15명이 일상을 구체적으로 기억하려고 블로그를 쓴다고 답했고, 14명은 자료 정리의 번거로움을, 6명은 당시 상황이 기억나지 않는 것을 어려움으로 꼽았습니다.",
            "In a survey of 30 women in their twenties, 15 blogged to remember their days in detail. 14 named sorting material as a difficulty and 6 named not remembering what happened."
          ),
          l(
            "6명과 두 차례 FGI를 해 세 가지 행태를 확인했습니다. 순간의 감상을 생생하게 남기고, 시간이 지나 그 감상을 회상하며, 자기만의 기준으로 기억을 다시 구성합니다.",
            "Two focus groups with six people showed three behaviors: capturing impressions vividly, recalling them later, and recomposing memories by their own standards."
          )
        ]
      },
      {
        title: STRATEGY,
        body: [
          l(
            "초기 기획은 자료 정리 부담에 머물러 타깃과 경험이 모호했습니다. 스스로 질문을 던져 점검한 뒤, 과거 감상을 복원하고 재구성하는 경험으로 방향을 바꿨습니다.",
            "The first plan stopped at the chore of sorting, leaving the target and experience vague. After questioning it, I turned to restoring and recomposing past impressions."
          )
        ],
        parallel: true,
        flow: [
          step("생생한 기록", "Capture", "AI 키링으로 기억하고 싶은 일상을 간편하게 기록", "Record moments easily with the AI keyring"),
          step("감상 복원", "Restore", "기록에 맥락을 연결해 블로그 소재로 사용", "Attach context so records become material"),
          step("재구성", "Recompose", "블로그 소재에 자기만의 관점을 더함", "Add your own point of view")
        ]
      },
      {
        title: DESIGN,
        body: [
          l(
            "ESP32-S3 보드 기반 키링이 터치, 기울기, 마이크 입력으로 순간을 남기면, 앱이 시간과 위치를 연결해 소재로 묶습니다. 이름은 'habit'에서 h를 뺀 것으로, 블로그 쓰기를 습관처럼 가볍게 한다는 뜻입니다.",
            "A keyring on an ESP32-S3 board records moments through touch, tilt, and voice, and the app links time and place to group them. The name drops the h from habit: blogging as light as a habit."
          )
        ],
        flow: [
          step("일상 기록", "Record", "키링으로 순간과 음성 남기기", "Mark a moment and your voice"),
          step("소재 탐색", "Explore", "시간·위치가 가까운 기록을 묶어 보기", "Browse records grouped by time and place"),
          step("글쓰기", "Write", "소재를 불러와 편집하고 글 작성", "Load material, edit, and write")
        ]
      },
      {
        title: OUTCOME,
        body: [
          l(
            "2026년 11월 29일부터 12월 3일까지 9명이 글쓰기 과제를 수행했고, Amplitude 이벤트 로그와 작성한 글, 인터뷰를 함께 분석했습니다.",
            "From November 29 to December 3, 2026, nine people did a writing task. I analyzed Amplitude event logs together with their posts and interviews."
          ),
          l(
            "8명 중 8명이 불러온 기록을 자기 말로 바꿔 썼습니다. 방문 장소와 시간 기록을 불러온 4명은 모두 이야기 형식을 갖춘 글을 썼습니다. 글에 담긴 자료 84개 중 82%가 사진이었습니다.",
            "All eight of eight rewrote loaded records in their own words. All four who loaded place and time records wrote posts with a narrative shape. Of 84 items used in posts, 82% were photos."
          )
        ]
      },
      {
        title: REFLECTION,
        body: [
          l(
            "다음 디자인에서는 소재를 참고해 직접 편집할 수 있게 하고, 날짜·장소처럼 기억을 불러올 맥락을 제공하며, 사진 편집 기능을 더합니다.",
            "Next, the design should let writers edit with material as reference, keep offering context such as date and place, and add photo editing."
          )
        ]
      }
    ]
  },
  "samsung-hospital": {
    title: l(
      "소아 환자 경험 연구: 소셜로봇 상호작용과 MRI 준비",
      "Pediatric Care Experience Research: Social Robot Interaction & MRI Preparation"
    ),
    type: l("병원 연구 · 캐릭터 콘텐츠 · 스코핑 리뷰", "Hospital research · Character content · Scoping review"),
    oneLiner: l(
      "병원에 온 아이의 경험을 살핀 연구: 소셜로봇과의 대화, 비진정 MRI 준비",
      "Research on children's hospital experiences: talking with a social robot and preparing for non-sedation MRI"
    ),
    role: l("행동 관찰, 캐릭터·프롬프트 디자인, 콘텐츠 운영, 문헌 검토", "Observation, character and prompt design, content operation, literature review"),
    team: l("삼성서울병원 다학제 연구팀", "Multidisciplinary team, Samsung Medical Center"),
    contributions: [
      l("체계적 문헌 검토", "Systematic literature review"),
      l("실험 중 사용성·로봇 인식 평가", "Usability and robot perception assessments"),
      l("영상 기반 아동 반응 분석", "Video-based analysis of children's responses"),
      l("캐릭터 설정과 LLM 프롬프트 디자인", "Character and LLM prompt design"),
      l("MRI 준비 중재 스코핑 리뷰", "Scoping review of MRI preparation")
    ],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "병원은 아이에게 부담이 큰 곳입니다. 로봇 상호작용 연구는 집단 단위로 보는 경우가 많아, 아이마다 다른 특성이 반응에 어떻게 작용하는지 살필 필요가 있었습니다.",
            "Hospitals weigh heavily on children. Robot interaction studies often look at groups, so we needed to see how each child's characteristics shape their response."
          ),
          l(
            "비진정 MRI는 아이가 시끄럽고 좁은 공간에서 가만히 있어야 합니다. 준비 프로그램은 많지만 공통된 이론 틀이 없어 무엇이 효과를 내는지 설명하기 어려웠습니다.",
            "Non-sedation MRI asks a child to lie still in a loud, narrow space. Preparation programmes are common but lack a shared theory, so it is hard to say what makes them work."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "로봇 연구에서는 문헌 검토, 실험 중 평가, 영상 기반 행동 분석을 맡았습니다.",
            "In the robot study I handled literature review, in-session assessments, and video-based behavior analysis."
          ),
          l(
            "MRI 연구에서는 PRISMA-ScR 지침에 따라 문헌을 검토하고, 여러 분야의 틀을 비교해 COM-B 행동모델을 분석 틀로 정했습니다.",
            "For MRI, I reviewed studies following PRISMA-ScR and, after comparing frameworks across fields, chose the COM-B behaviour model."
          )
        ]
      },
      {
        title: DESIGN,
        body: [
          l(
            "대화 콘텐츠는 전문가의 지침을 캐릭터와 프롬프트로 옮기고, 테스트하며 고쳤습니다.",
            "For dialogue content, I turned expert guidelines into a character and prompts, then tested and revised."
          )
        ],
        flow: [
          step("지침", "Guidelines", "아동심리 전문가의 발달 단계별 대화 지침", "A child psychology expert's guidelines by stage"),
          step("디자인", "Design", "캐릭터 설정과 LLM 프롬프트", "Character settings and LLM prompts"),
          step("테스트", "Test", "주제 이탈, 감정 토로, 기술 오류 상황 확인", "Off-topic talk, emotional disclosure, technical errors")
        ]
      },
      {
        title: OUTCOME,
        body: [
          l(
            "두 연구 모두 논문 작업 중입니다. 공개 전 결과와 참여 아동 정보는 싣지 않습니다.",
            "Both studies are being written up. Unpublished results and participant information are not shown here."
          )
        ]
      }
    ]
  },
  "le-petit-care": {
    title: l(
      "Le Petit Care: AI 기반 확장현실로 구현한 아동 맞춤형 ADHD 증상 관리 디자인",
      "Le Petit Care: A Child-Attuned Design for Personalized ADHD Symptom Management Through AI-powered Extended Reality"
    ),
    type: l("헬스케어 · XR · 학생 디자인 경진", "Healthcare · XR · Student design competition"),
    oneLiner: l(
      "ADHD 아동이 『어린 왕자』 속 미션을 하며 증상을 확인받고 맞춤 훈련을 하는 AI·XR 프로그램",
      "An AI and XR program where children with ADHD play through The Little Prince for screening and personalized training"
    ),
    role: l(
      "선행연구·전문가 인터뷰, 이야기와 게임 디자인, UX 디자인, 학회 발표",
      "Literature review and expert interviews, story and game design, UX design, conference presentation"
    ),
    team: l("5인 팀", "5 members"),
    tools: ["Unity", "C#"],
    highlight: l("ACM CHI 2025 Student Design Competition Finalist · 논문 게재", "ACM CHI 2025 Student Design Competition Finalist · Published"),
    outcomes: [
      same("ACM CHI 2025 Student Design Competition Finalist"),
      l("CHI EA '25 논문 게재", "Published in CHI EA '25")
    ],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "약은 ADHD 증상을 덜어 주지만, 진단과 치료를 거치며 아이가 겪는 낙인과 위축까지 다루지는 못합니다. 약물치료를 대신하는 것이 아니라, 아이가 거부감 없이 참여할 수 있는 보완 수단을 만들고자 했습니다.",
            "Medication eases ADHD symptoms, but not the stigma or self-doubt a child can pick up through diagnosis and treatment. We set out to complement medication, not replace it, with something children would willingly take part in."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "아동학 교수, 정신건강의학과 전문의, 디지털 헬스케어 기업 대표를 인터뷰하고 문헌을 검토했습니다. 아이의 인지 부담을 줄이고, 계속하고 싶게 만드는 것이 디자인의 조건이었습니다.",
            "We interviewed a child studies professor, a psychiatrist, and a digital healthcare CEO, then reviewed the literature. Two conditions shaped the design: keep cognitive load low, and make children want to continue."
          )
        ]
      },
      {
        title: STRATEGY,
        body: [
          l(
            "검사를 받는다는 느낌 대신 어린 왕자의 여정을 함께한다고 느끼도록 구성했습니다.",
            "Instead of sitting a test, the child joins the Little Prince on his journey."
          )
        ],
        flow: [
          step("미션", "Mission", "이야기 속 과제 수행", "Play a task inside the story"),
          step("신호", "Signals", "음성·시선·움직임 수집", "Capture voice, gaze, and movement"),
          step("훈련", "Training", "AI가 분석해 맞춤 훈련 구성", "AI shapes personalized training")
        ]
      },
      {
        title: DESIGN,
        body: [
          l(
            "글자를 줄이고 그림과 소리로 안내했으며, 원작을 각색해 미션마다 확인하려는 능력을 연결했습니다. 팀은 Unity와 C#으로 AR 글래스용 프로토타입을 만들었습니다.",
            "We replaced most text with visual and audio cues, and adapted the story so that each mission looks at a specific ability. The team built a prototype for AR glasses in Unity and C#."
          )
        ]
      },
      {
        title: OUTCOME,
        body: [
          l(
            "참가자 7명의 예비 사용자 연구에서 대화가 길고 반복적이며, 일부 미션은 무엇을 해야 하는지 알기 어렵다는 점을 찾았습니다. 아동을 대상으로 한 검증이나 치료 효과 검증은 하지 않았습니다.",
            "A preliminary study with seven participants showed that the dialogue was long and repetitive, and that some mission goals were unclear. We did not test with children or measure therapeutic effect."
          )
        ]
      },
      {
        title: REFLECTION,
        body: [
          l(
            "실제 사용자가 될 아동에게 확인하려면 연구윤리 심의 일정을 처음부터 계획에 넣어야 합니다.",
            "Testing with the children it is meant for requires planning ethics review from the start."
          )
        ]
      }
    ]
  },
  "romanticeuro-ads": {
    title: l("로맨틱유로 Meta 릴스 광고 퍼포먼스 마케팅", "RomanticEuro: Performance Marketing with Meta Reels Ads"),
    type: l("산학협력 · 퍼포먼스 마케팅", "Industry partnership · Performance marketing"),
    oneLiner: l(
      "유럽 세미패키지 여행사의 릴스 광고를 가설 수립부터 데이터 확인까지 진행",
      "Reels ads for a European semi-package travel agency, from hypothesis to data"
    ),
    role: l("가설·광고 기획, 소재 제작, 측정 디자인", "Hypotheses and ad planning, creative production, measurement design"),
    team: l("5인 팀", "5 members"),
    contributions: [
      l("전체 가설과 광고 기획 정리", "Consolidated hypotheses and ad plan"),
      l("광고 소재 영상 전부 제작", "Produced all ad videos"),
      l("랜딩 페이지 측정 요구사항과 집계 기준 정리", "Defined landing page tracking and counting rules"),
      l("측정 결과 검증", "Verified measured results")
    ],
    tools: ["Meta Ads", "Meta Pixel", "Amplitude"],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "통합문의에 어떤 문의가 섞였는지 확인하기 어려워 KPI를 CPA(카톡 상담 버튼 클릭 기준)로 정하고, 광고할 상품과 소재의 차별점을 데이터로 정해야 했습니다.",
            "The general inquiry channel mixed unknown requests, so we set CPA on KakaoTalk consultation clicks as the KPI and had to choose the product and creative angle from data."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "광고 분석, 홈페이지·경쟁사 분석, 시장 조사를 하나로 묶어 광고 상품과 소재 A/B 주제를 정했습니다.",
            "We combined ad analysis, website and competitor review, and market research to pick the product and the A/B theme."
          )
        ]
      },
      {
        title: DESIGN,
        body: [
          l(
            "전체 가설과 광고 기획을 정리하고 소재 영상을 만들었으며, 랜딩 페이지에서 측정할 항목과 집계 기준을 정했습니다. 계측 코드는 AI 도구를 활용해 구현했습니다.",
            "I consolidated the plan, produced the videos, and decided what the landing page should measure and how to count it. The tracking code was written with the help of AI tools."
          )
        ]
      },
      {
        title: OUTCOME,
        body: [l("표본이 작아 경향으로 해석합니다.", "The sample is small, so we read these as tendencies.")],
        flow: [
          step("가설", "Hypothesis", "스위스뷰를 강조한 소재의 반응이 좋을 것", "Ads stressing the Swiss view will do better"),
          step(
            "결과",
            "Result",
            "링크 CTR 비강조 4.47% vs 강조 3.33%. 1차 CPA $32 (KPI $150)",
            "Link CTR 4.47% without vs 3.33% with the emphasis. Round 1 CPA $32 (KPI $150)"
          ),
          step("수정", "Revision", "변수 분리가 안 됐다고 보고, 관계 강조 여부만 바꾼 2차 소재 집행", "Variables were mixed, so round 2 changes only one: the emphasis on relationships")
        ]
      },
      {
        title: REFLECTION,
        body: [
          l(
            "비교하려던 변수와 실제로 비교된 변수가 같은지 디자인 단계에서 확인해야 합니다.",
            "Check at the design stage that the variable you mean to compare is the one actually being compared."
          )
        ]
      }
    ]
  },
  sophybara: {
    title: l("SophyBARA: 멀티 철학자 에이전트 토론", "SophyBARA: Reviving Philosophical Discourse through Anthropomorphic Capybara Agents"),
    type: l("연구 · AI 멀티에이전트", "Research · AI multi-agent"),
    oneLiner: l("카피바라 철학자 에이전트들과 함께 토론하는 AI 플랫폼", "An AI platform for debating with capybara philosopher agents"),
    role: l("컨셉 디자인, HCI 프레이밍", "Concept design, HCI framing"),
    contributions: [
      l("1:1 대화에서 토론장으로 이어지는 인터랙션 구조", "Interaction architecture from 1:1 chat to arena"),
      l("사용자 개입 방식 디자인", "Participatory intervention design"),
      l("철학적 사고를 돕는 단계 전략", "Philosophical scaffolding strategy"),
      l("카피바라 페르소나 방향", "Capybara persona direction")
    ],
    summary: l(
      "SophyBARA는 철학 토론에 더 쉽게 참여하도록 만든 AI 멀티에이전트 플랫폼입니다. 카피바라 페르소나 에이전트와 구조화된 토론 흐름으로, 처음인 사람도 질문을 넓히고 관점을 바꿔 보도록 돕습니다.",
      "SophyBARA is an AI multi-agent platform that makes philosophical debate easier to join. Capybara personas and a structured debate flow help newcomers widen their questions and shift perspective."
    )
  },
  "xreal-xmc-uxr-lab": {
    title: l("Xnode: XR 제작팀을 위한 AI 협업 플랫폼", "Xnode: An AI-assisted Collaboration Platform for XR Production Teams"),
    type: l("협업 플랫폼 · UX 리서치", "Collaboration platform · UX research"),
    oneLiner: l("XR 제작팀의 맥락 공유를 돕는 AI 협업 플랫폼", "An AI collaboration platform that helps XR teams share context"),
    role: l("UX 리서처", "UX researcher"),
    contributions: [
      l("연구 질문 정의", "Defining research questions"),
      l("협업의 어려움 정리", "Synthesizing collaboration pain points"),
      l("사용자 중심 요구사항 도출", "User-centered requirements"),
      l("개발자와 제품 사용 지표 20개와 이벤트 추적 요구사항 정의", "Defined 20 usage metrics and event-tracking requirements with developers"),
      l("5개 팀의 채팅 로그 175건 분석으로 도입 장벽 확인", "Analyzed 175 chat logs from five teams to find adoption barriers")
    ],
    summary: l(
      "Xnode는 XR 제작팀의 협업 병목을 줄이기 위한 AI 보조 협업 플랫폼입니다. 회의 맥락, 팀 용어, 프로젝트 이력을 연결해 질의응답과 요약을 지원하고, 역할 사이의 소통 비용을 줄이는 것을 목표로 합니다.",
      "Xnode is an AI-assisted platform for easing collaboration bottlenecks in XR production. It links meeting context, team vocabulary, and project history to answer questions and summarize, aiming to cut the cost of talking across roles."
    )
  },
  "xr-ay-contamination-prevention": {
    title: l("XR-ay: 수술 환경에서 오염 방지를 위한 XR", "XR-ay: XR-based Contamination Prevention Feedback for Surgical Environments"),
    type: l("UX 디자인 수업 · XR", "UX design course · XR"),
    oneLiner: l("수술실의 오염 상황을 알아차리고 예방하도록 돕는 XR 피드백 시스템 제안", "A proposed XR feedback system for noticing and preventing contamination in surgery"),
    role: l("문제 정의, 선행연구 분석, 인터랙션 컨셉", "Problem framing, prior work, interaction concept"),
    team: l("UX 디자인 스튜디오 팀 프로젝트", "UX design studio team"),
    summary: l(
      "XR-ay는 수술실 멸균 환경의 오염 상황을 실시간으로 알아차리고 예방하도록 돕는 XR 피드백 시스템 제안입니다. 수술장에 익숙하지 않은 학습자를 대상으로 위험 행동과 멸균 경계 인지 문제를 분석하고, VR 시뮬레이션 프로토타입에서 AR로 확장할 수 있는 인터랙션 구조를 디자인했습니다.",
      "XR-ay proposes real-time XR feedback to help people notice and prevent contamination in sterile operating rooms. For learners new to surgery, we analyzed risky actions and sterile-boundary awareness and designed an interaction structure that starts in VR simulation and can extend to AR."
    )
  },
  "vpt-robot": {
    title: l(
      "소셜로봇의 눈과 믿음이 관점 수용에 미치는 영향",
      "Can It See or Just Look? The Role of Eyes and Beliefs in Visual Perspective Taking with Social Robots"
    ),
    type: l("HRI 실험 연구", "HRI experiment"),
    oneLiner: l("로봇의 눈과 '볼 수 있다'는 믿음이 관점 수용에 미치는 영향을 본 실험", "An experiment on how a robot's eyes and beliefs about its sight affect perspective taking"),
    role: l("연구 프레이밍, 실험 디자인", "Study framing, experiment design"),
    contributions: [
      l("눈 유무와 시각 능력 믿음 조건 정의", "Defining eye and belief conditions"),
      l("결과 해석과 로봇 디자인 시사점 정리", "Interpreting outcomes for robot design")
    ],
    summary: l(
      "사람이 사회적 로봇의 시점을 얼마나 자연스럽게 받아들이는지 실험으로 살폈습니다. 로봇의 눈 유무와 '볼 수 있다'는 단서를 분리해 분석해, 인간-로봇 상호작용 디자인에 필요한 단서를 확인했습니다.",
      "We tested how readily people take a social robot's point of view. Separating visible eyes from cues about whether it can see, we examined which signals matter for human-robot interaction design."
    )
  },
  "campus-visual-beauty-service": {
    title: l("교정의 시각적 아름다움에 관한 사용자 연구와 서비스 제안", "Campus Visual Beauty: User Research and Service Proposal"),
    type: l("사용자 연구 수업", "User research course"),
    oneLiner: l("학생들이 교정의 아름다움을 즐기는 방식을 조사하고 서비스 방향을 제안", "How students enjoy their campus's beauty, and a service direction from it"),
    role: l("관찰·FGI, 인사이트 정리, 컨셉", "Observation, focus groups, synthesis, concept"),
    team: l("5인 팀", "5 members"),
    summary: l(
      "이화여대 학생들이 교정의 시각적 아름다움을 어떻게 경험하는지 살핀 사용자 연구입니다. 관찰, FGI, 설문에서 학생들이 계절·시간·날씨의 변화에 반응해 사진을 찍고 감정을 환기한다는 패턴을 찾았고, 실내에서도 자연의 변화를 느낄 수 있는 서비스 방향을 제안했습니다.",
      "User research on how Ewha students experience the visual beauty of campus. Observation, focus groups, and a survey showed that changes in season, time, and weather prompt photos and lift moods. We proposed bringing those changes into indoor spaces."
    )
  },
  "busking-performer-ux-design": {
    title: l("버스킹 공연자를 위한 사용자 경험 디자인", "Experience Design for Busking Performers"),
    type: l("UX 디자인 수업", "UX design course"),
    oneLiner: l("버스킹 공연자와 관객의 상호작용을 조사하고 AR 무대 시나리오를 제안", "Research on performer-audience interaction and AR stage scenarios"),
    role: l("관찰·FGI, 인사이트 정리, 시나리오", "Observation, focus groups, synthesis, scenarios"),
    team: l("2024-2 UX 디자인 2팀", "Team 2, UX Design class, Fall 2024"),
    summary: l(
      "버스킹 공연자가 공연 중 관객의 관심을 붙잡고 상호작용을 넓히기 어려운 문제를 사용자 연구로 분석했습니다. 관찰, FGI, 시나리오를 거쳐 공연 상황별 UX 개입안을 정리하고, 공간증강현실(SAR)과 플로팅 홀로그램을 활용한 공연 경험을 제안했습니다.",
      "We studied why buskers struggle to hold attention and widen interaction mid-performance. Through observation, focus groups, and scenarios we mapped interventions for different moments and proposed performances using spatial AR and floating holograms."
    )
  },
  "jeonsim-cheongchun-manchan": {
    title: l("전심전력 청춘만찬: 급식 카드 AR 체험", "Jeonsim Cheongchun Manchan: A School-Lunch Card AR Experience"),
    type: l("Color:ing 9기 전시 작품", "Color:ing 9th exhibition"),
    oneLiner: l("급식 카드의 QR을 찍으면 급식판 위에 메뉴가 나타나는 AR 전시 체험", "Scan a lunch card and the dish appears on your tray in AR"),
    role: l("기획부터 AR 구현까지", "From concept to AR build"),
    team: l("개인작", "Solo work"),
    contributions: [
      l("기획", "Concept"),
      l("카드 디자인", "Card design"),
      l("3D 모델링", "3D modeling"),
      l("AR 구현", "AR build"),
      l("체험 동선과 안내문 디자인", "Visitor flow and guide design")
    ],
    tools: ["Adobe Aero"],
    outcomes: [l('Color:ing 9기 전시 "전심전력 청춘예찬" 출품', "Shown at the Color:ing 9th exhibition")],
    summary: l(
      '같은 청춘을 보낸 관람객이 함께 떠올릴 기억으로 학교 급식을 골라, 메뉴 12종을 감정 속성과 스탯을 가진 게임 카드로 만들었습니다. 카드 뒷면 QR을 찍으면 급식판 위에 메뉴가 3D AR로 나타납니다. 체험 안내는 가정통신문 형식으로 만들어 세계관을 지키면서 5단계 사용법을 한 장에 담았습니다. 관람객은 "그땐 급식 하나에도 전심전력이었는데"라고 말해 주었습니다.',
      'I chose school lunch as a memory visitors who shared those years could return to, and turned 12 dishes into game cards with emotions and stats. Scanning the QR on the back brings the dish onto a lunch tray in 3D AR. The guide takes the form of a school notice, keeping the world intact while explaining five steps on one page. One visitor recalled giving their all even to a school lunch.'
    )
  },
  "gaenjigaeng-hipgaeng-dosa": {
    title: l("갠지갱! 힙갱도사 납시오: 국악 인터랙티브 미디어 아트", "Gaenjigaeng! Enter the Hip-gaeng Master: Gugak Interactive Media Art"),
    type: l("Color:ing 8기 전시 작품", "Color:ing 8th exhibition"),
    oneLiner: l("버튼을 누르면 국악 소리와 그래픽이 반응하는 인터랙티브 미디어 아트", "Interactive media art where buttons set off Korean traditional music and graphics"),
    role: l("기획부터 사운드 구성까지", "From concept to sound"),
    team: l("개인작", "Solo work"),
    contributions: [
      l("작품 기획", "Concept"),
      l("도술서 스토리텔링", "Spellbook storytelling"),
      l("Arduino 입력 디자인", "Arduino input design"),
      l("TouchDesigner 구현", "TouchDesigner build"),
      l("사운드 구성", "Sound")
    ],
    tools: ["Arduino", "TouchDesigner"],
    outcomes: [l('Color:ing 8기 전시 "현실의 히어로" 출품', "Shown at the Color:ing 8th exhibition")],
    summary: l(
      '국악의 아름다움이 일상을 아름답게 만드는 힘을 보여 주는 작품입니다. 관객이 3색 버튼과 터치 센서를 조작하면 꽹과리, 장구, 북, 징 소리와 그래픽이 반응합니다. 네 악기를 사방신과 천둥번개, 비, 구름, 바람에 대응시킨 도술서를 따라 읽으며 관객은 힙갱도사가 됩니다. 여러 센서를 실험한 끝에 누구나 쉽게 조작할 수 있는 버튼과 터치로 정했습니다. 한 관객은 국악이 이렇게 매력 있는 음악인지 처음 알았다고 말해 주었습니다.',
      'A work about how the beauty of gugak, Korean traditional music, can brighten everyday life. Three colored buttons and a touch sensor set off the sounds of four percussion instruments with graphics. Following a spellbook that maps the instruments to four guardian creatures and to thunder, rain, cloud, and wind, the visitor becomes the Hip-gaeng Master. After trying several sensors I settled on buttons and touch that anyone can use. One visitor said they had never known gugak could be so appealing.'
    )
  },
  "train-of-danger": {
    title: l("위험한 열차: 지하철 1호선 빌런 텍스트 노벨 게임", "Train of Danger: A Visual Novel about Seoul Line 1 Villains"),
    type: l("Color:ing 8기 전시 작품 · 게임", "Color:ing 8th exhibition · Game"),
    oneLiner: l("지하철 1호선 빌런 밈을 소재로 한 선택형 텍스트 노벨 게임", "A choice-based visual novel built on the Seoul Line 1 villain meme"),
    role: l("팀 리더·PM, 게임 개발, 스토리텔링·굿즈 기획", "Team lead and PM, development, story and goods"),
    team: l("4인 팀", "4 members"),
    contributions: [
      l("팀원 모집과 일정 조율", "Recruiting and scheduling"),
      l("Ren'Py 게임 개발", "Game development in Ren'Py"),
      l("전체 스토리텔링", "Storytelling"),
      l("굿즈 기획", "Goods planning")
    ],
    tools: ["Ren'Py"],
    outcomes: [l('Color:ing 8기 전시 "현실의 히어로" 출품', "Shown at the Color:ing 8th exhibition")],
    summary: l(
      "플레이어는 빌런마다 퇴치할지 회개시킬지 고르고, 선택에 따라 엔딩이 달라집니다. 기획에서 개발로 넘어갈 때 BGM, 표정, 분기 같은 구현 정보가 빠지는 문제를 요구사항 표로 정리해 풀었습니다. 게임 속 요소를 투명 포토카드와 띠부씰 스티커로 옮겨 전시 공간, 게임, 굿즈가 하나의 세계로 이어지게 했고, 관람객은 그 덕분에 이야기를 더 잘 느꼈다고 말해 주었습니다.",
      "For each villain the player chooses to defeat or reform them, and the ending follows. When details such as music, expressions, and branches went missing between planning and development, I solved it with a shared requirements table. Photocards and stickers carried the game into the room, so space, game, and goods read as one world, which visitors said helped them feel the story."
    )
  },
  "nh-open-innovation": {
    title: l("NH농협은행 AI·디지털자산 오픈이노베이션 딜소싱", "NH NongHyup Bank: Open Innovation Deal Sourcing in AI and Digital Assets"),
    type: l("산학협력 · 벤처투자 동향 분석", "Industry partnership · Venture investment research"),
    oneLiner: l("은행 업무 분석을 바탕으로 AI·디지털자산 협력 기업 발굴", "Sourcing AI and digital asset partners based on an analysis of the bank's work"),
    role: l("은행 내부 분석, 투자 동향 조사, 평가 기준 설계, 후보 기업 조사·컨택·인터뷰", "Internal analysis of the bank, investment research, scoring criteria, candidate research, outreach and interviews"),
    team: l("8인 팀 · 진행 중", "8 members · In progress"),
    contributions: [
      l("은행 데스크 리서치를 바탕으로 클라이언트 킥오프 인터뷰 질문지 작성", "Wrote the client kickoff interview questionnaire based on desk research on the bank"),
      l("은행 전 부서의 업무를 분석해 과제 아이디어 제안", "Analyzed the work of every bank department and proposed project ideas"),
      l("은행의 보유 AI 역량 분석, 팀의 후보 기업 기술 중복 검토에 활용", "Analyzed the bank's in-house AI capabilities, which the team used to check candidates for overlap"),
      l("해외 투자기관의 최근 3년 투자 내역, 해외 기업 276곳, 국내 금융권 사례 75건 조사", "Researched three years of overseas investors' deals, 276 overseas companies, and 75 Korean financial-sector cases"),
      l("AI·핀테크 보고서 분석, 테마 분류 교차검토용 AI 프롬프트를 제작해 팀에 공유", "Analyzed AI and fintech reports, and shared an AI prompt I wrote to cross-check the theme taxonomy"),
      l("팀 공통 조사 프롬프트와 규제·도입 가능성 중심의 우선순위 기준 제안", "Proposed a shared research prompt, and priority criteria built around regulation and feasibility"),
      l("담당 투자 테마 10개의 평가 근거 조사 및 정의 보완", "Researched scoring evidence and sharpened definitions for 10 investment themes"),
      l("롱리스트·숏리스트 선별 기준과 협력 평가 항목 공동 설계", "Co-designed the longlist and shortlist filters and the partnership scoring criteria"),
      l("문서·업무 AI 분야의 국내 기업 발굴, 숏리스트 19곳 상세 조사", "Sourced Korean companies in document and workflow AI, and researched 19 shortlisted ones in depth"),
      l("후보 기업 5곳의 컨택 메일 작성, 팀원 결과물 교차검토", "Wrote outreach emails to five candidates and cross-reviewed teammates' work"),
      l("기업 인터뷰 참여, 담당 기업의 사전 질문지와 검증 가설 작성", "Joined company interviews, and wrote the questionnaire and hypotheses for the company I led"),
      l("최종 보고서의 은행 조직 현황·역량 파트 담당", "Own the organization and capability sections of the final report")
    ],
    tools: ["Excel", "Google Sheets"],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "AI와 디지털자산 분야에서 NH농협은행과 협력할 수 있는 스타트업을 발굴하는 산학협력 과제입니다. 은행의 조직과 업무를 분석한 뒤, 필요한 기술과 기업을 조사했습니다.",
            "An industry partnership to find startups in AI and digital assets that could work with NH NongHyup Bank. We analyzed the bank's organization and work, then researched the technologies and companies it needed."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "국내외의 최근 투자·협력 사례와 산업 보고서, 관련 규제를 조사했습니다. 은행의 투자 사례와 실제 업무 도입 사례는 따로 분류했습니다.",
            "We reviewed recent investment and partnership cases in Korea and abroad, industry reports, and regulation. We classified banks' investments separately from cases of actual use in their operations."
          ),
          l(
            "유사한 기술은 모델과 도구, 적용 업무, 실행 권한을 기준으로 비교했습니다. 해외 사례는 국내 규제를 검토해 적용 가능성을 판단했습니다.",
            "We compared similar technologies by model and tool, target task, and permission to act. For overseas cases, we reviewed Korean regulation to judge whether they could apply."
          )
        ]
      },
      {
        title: STRATEGY,
        body: [
          l(
            "투자 동향을 바탕으로 테마를 선정하고, 국내 도입 가능성 등을 검토해 탐색 영역을 좁혔습니다. 숏리스트 평가 기준은 항목이 겹치지 않는 5점 척도로 설계하고, 가상의 기업에 적용해 보완점을 확인했습니다.",
            "We selected themes from investment trends and narrowed the search areas by reviewing factors such as feasibility in Korea. I designed non-overlapping five-point shortlist criteria and tested them on imaginary companies to find what to improve."
          )
        ],
        flow: [
          step("투자 동향", "Investment trends", "국내외 사례 수집", "Cases in Korea and abroad"),
          step("테마", "Themes", "정의와 평가", "Definition and scoring"),
          step("롱리스트", "Longlist", "후보 기업 발굴", "Finding candidates"),
          step("숏리스트", "Shortlist", "144곳", "144 companies"),
          step("핵심 후보", "Key companies", "29곳", "29 companies")
        ]
      },
      {
        title: OUTCOME,
        body: [
          l(
            "팀에서 숏리스트 144곳과 핵심 후보 29곳을 선정했고, 현재 최종 제안을 준비하고 있습니다. 진행 중인 과제이므로 은행의 니즈와 평가 결과, 기업별 비공개 정보는 제외했습니다.",
            "The team selected a shortlist of 144 and 29 key companies, and is now preparing the final proposal. As the project is ongoing, the bank's needs, scoring results, and non-public company information are not included."
          )
        ]
      },
      {
        title: REFLECTION,
        body: [
          l(
            "[유망한 기술인지와 이 조직에 필요한 기술인지는 따로 증명해야 한다]",
            "[A promising technology and one this organization needs must be proven separately]"
          ),
          l(
            "투자가 몰린다는 사실만으로는 클라이언트에게 기술을 제안하기 어려웠습니다. 클라이언트가 보유한 AI로 필요한 업무를 처리할 수 있는지도 확인해야 했습니다. 그래서 기술별로 실행 가능한 업무와 범위를 비교해, 기존 역량과 중복되는지 보완하는지 판단했습니다. 설득력 있는 제안을 하려면 시장에서 유망하다는 근거와 조직의 업무에 맞는다는 근거가 각각 필요하다는 점을 배웠습니다.",
            "The fact that a technology attracted investment was not enough to propose it to the client. We also had to check whether the client's existing AI could handle the work needed. So I compared which tasks each technology could carry out and how far, and judged whether it overlapped with or complemented existing capabilities. I learned that a convincing proposal needs separate evidence that a technology is promising in the market and that it fits the organization's work."
          )
        ]
      }
    ]
  },
  "retail-ai-ma-valueup": {
    title: l("AI 리테일 자동화 스타트업 M&A 밸류업 전략", "M&A Value-up Strategy for an AI Retail Automation Startup"),
    type: l("산학협력 · M&A", "Industry partnership · M&A"),
    oneLiner: l("경쟁·거래 사례를 분석해 밸류업과 인수 전략을 검토", "Analyzing competitors and deals to shape value-up and acquisition options"),
    role: l("경쟁·거래 사례 조사, 실사 준비, 밸류업 시나리오 작성", "Competitor and deal research, due diligence preparation, value-up scenario"),
    team: l("7인 팀 · 진행 중", "7 members · In progress"),
    contributions: [
      l("경쟁사와 투자·인수·PoC 사례 조사, 팀 브리핑", "Researched competitors and investment, acquisition, and PoC cases, and briefed the team"),
      l("재무적·전략적 투자자를 구분한 접근과 인수자를 먼저 정한 뒤 M&A 전략을 짜는 방식 제안", "Proposed separating financial and strategic investors, and deciding on the acquirer before planning the M&A strategy"),
      l("현재 서비스 시장과 확장 가능한 시장을 구분해 시장 범위 점검", "Checked market scope by separating the current service market from possible expansion markets"),
      l("경쟁사 비교와 기술 자료 원문 검토로 실사 질문 준비", "Prepared due diligence questions from competitor comparisons and primary technical documents"),
      l("실사의 정성 평가 항목에 지표가 필요하다고 제안", "Suggested adding measures for qualitative due diligence items"),
      l("상장 비교기업 선정 기준 제안과 수치 검증", "Proposed criteria for listed peers and verified their figures"),
      l("담당 밸류업 시나리오 작성, DCF 가정 정리", "Wrote my assigned value-up scenario and organized its DCF assumptions"),
      l("기업 소개·산업 분석 장표 제작, 프로젝트 마일스톤 수립", "Built the company overview and industry analysis slides, and set project milestones")
    ],
    caseStudy: [
      {
        title: CONTEXT,
        body: [
          l(
            "AI 리테일 자동화 스타트업의 가치를 높여 M&A로 연결할 방법을 설계하는 산학협력 과제입니다. 회사의 성장 방향과 예상 인수자, 인수 이유를 함께 설계했습니다.",
            "An industry partnership to design how an AI retail automation startup could raise its value and reach an M&A. We designed the company's growth direction together with its likely acquirers and their reasons to buy."
          ),
          l(
            "산학협력 과제이므로 회사명, 재무 정보, 실사 내용, 전략의 결론은 공개하지 않습니다.",
            "As an industry partnership, the company name, financials, due diligence, and conclusions are not published."
          )
        ]
      },
      {
        title: RESEARCH,
        body: [
          l(
            "시장을 분석하고 경쟁사의 투자·실증·상용화·제휴 이력을 비교했습니다. 비교 결과를 바탕으로 실사 질문 목록을 제작했습니다.",
            "I analyzed the market and compared competitors' investments, pilots, commercialization, and partnerships. Based on the comparison, I made a list of due diligence questions."
          )
        ]
      },
      {
        title: STRATEGY,
        body: [
          l(
            "인수 후보를 유형별로 나누고, 유형마다 인수로 얻는 이점을 정리해 전략을 세웠습니다. 제가 맡은 시나리오는 적용 사례 하나에 집중했고, 확인된 내용과 가정을 구분해 작성했습니다.",
            "We grouped potential acquirers by type and built the strategy on what each type would gain from an acquisition. My scenario focused on one use case and marked confirmed facts apart from assumptions."
          )
        ]
      },
      {
        title: REFLECTION,
        body: [
          l(
            "[Exit 전략은 회사를 이해하는 데서 시작한다]",
            "[An exit strategy starts with understanding the company]"
          ),
          l(
            "인수 후보를 많이 찾았지만, 이 회사를 인수해야 할 이유는 설명하기 어려웠습니다. 회사가 무슨 문제를 풀려고 시작했고 그동안 뭘 쌓았는지 다시 살펴본 뒤에야, 어느 방향으로 키우고 누구를 만나야 할지 정리할 수 있었습니다.",
            "We found many potential acquirers, but it was hard to explain why they should acquire this company. Only after looking again at what problem it set out to solve and what it had built since could we work out where to grow it and whom to approach."
          ),
          l(
            "[기업가치는 보는 기준에 따라 달라진다]",
            "[A company's value depends on what you measure it by]"
          ),
          l(
            "계약한 고객 수로 보면 커 보이던 회사가 실제 사용하는 고객 수로 보면 달랐습니다. 어느 시장에 진출하고 누가 인수한다고 가정하는지에 따라서도 예상 가치가 바뀌었습니다. 이후에는 수치의 산정 기준과 가정을 먼저 확인했습니다.",
            "A company that looked large by the number of signed customers looked different by the number actually using it. The expected value also changed with the market we assumed it would enter and who would acquire it. After that, I checked how a figure was calculated and what it assumed before using it."
          ),
          l(
            "[함께 일하려면 기준 자료부터 맞춰야 한다]",
            "[Working together starts with agreeing on the reference material]"
          ),
          l(
            "같은 항목인데 숫자가 서로 맞지 않아 확인해 보니, 팀원이 공유한 문서와 제가 작업하던 문서의 버전이 달랐습니다. 그 뒤로는 숫자를 따지기 전에 어느 문서를 기준으로 하는지부터 맞췄습니다. 폐업과 청산처럼 비슷해 보이는 용어도 팀에서 뜻을 정리하고 썼습니다. 각자 조사한 내용을 하나의 전략으로 합치려면 같은 자료와 용어를 써야 한다는 점을 배웠습니다.",
            "When figures for the same item did not match, I found that the document a teammate had shared and the one I was working from were different versions. From then on we agreed on the reference document before debating numbers. We also settled the meanings of similar-looking terms, such as business closure and liquidation. I learned that combining separate research into one strategy requires the same documents and terms."
          )
        ]
      }
    ]
  }
};
