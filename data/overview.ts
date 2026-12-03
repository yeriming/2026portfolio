export type ProjectOverview = {
  type?: string;
  team?: string;
  role?: string;
  contributions?: string[];
  tools?: string[];
  outcomes?: string[];
};

/**
 * Only facts already stated in the project data or confirmed by Yerim are listed here.
 * Missing fields are intentionally omitted so the overview never shows invented details.
 */
export const overviews: Record<string, ProjectOverview> = {
  fictory: {
    role: "UX concept & interaction design lead",
    contributions: [
      "Fan behavior insight synthesis",
      "Narrative flow design",
      "Character-agent interaction patterns",
      "Mobile interface strategy for episodic storytelling"
    ]
  },
  abit: {
    type: "학사 졸업 프로젝트",
    team: "개인 프로젝트",
    role: "기획부터 사용성 평가까지 전 과정",
    contributions: [
      "문헌·서비스 조사",
      "설문과 FGI",
      "디자인 목표 도출",
      "키링과 앱 설계",
      "프로토타입 제작",
      "사용성 평가와 Amplitude 분석"
    ],
    tools: ["Amplitude"]
  },
  "samsung-hospital": {
    type: "Hospital research project",
    team: "Multidisciplinary research team, Samsung Medical Center",
    role: "Research Associate",
    contributions: [
      "Systematic literature review",
      "Usability and robot perception assessments during the experiment",
      "Analysis of child responses from post-session video recordings",
      "Qualitative manuscript in preparation"
    ]
  },
  "le-petit-care": {
    type: "Research · Student design competition",
    team: "5-person team",
    role: "HCI/UX research and service design strategy",
    contributions: [
      "Interview insight synthesis",
      "Child-centered interaction design",
      "Narrative-based therapeutic flow planning for the XR experience"
    ],
    tools: ["Unity", "C#"],
    outcomes: [
      "ACM CHI 2025 Student Design Competition Finalist",
      "Presented at CHI EA '25 (Yokohama)"
    ]
  },
  "romanticeuro-ads": {
    type: "산학협력 퍼포먼스 마케팅",
    team: "팀 프로젝트 (5인)",
    role: "가설·광고 기획, 소재 제작, 측정 설계",
    contributions: [
      "전체 가설과 광고 기획 정리",
      "광고 소재 영상 전부 제작",
      "랜딩 페이지 계측 요구사항 정의와 집계 기준 정리",
      "측정 결과 검증"
    ],
    tools: ["Meta Ads", "Amplitude"]
  },
  sophybara: {
    role: "Concept design & HCI framing lead",
    contributions: [
      "Interaction architecture (1:1 Chat to Arena transition)",
      "Participatory intervention design",
      "Philosophical scaffolding strategy",
      "Persona/UX direction for capybara philosopher agents"
    ]
  },
  "acting-theory": {
    role: "Research framing & conceptual model",
    contributions: [
      "Stanislavski–Adler reinterpretation strategy",
      "Concept selection criteria for AI applicability",
      "Prompt-level operationalization for persona design"
    ]
  },
  "xreal-xmc-uxr-lab": {
    role: "User researcher, UXR Lab",
    contributions: [
      "Defining research questions",
      "Synthesizing collaboration pain points",
      "Shaping user-centered requirements for the assistant workflows"
    ]
  },
  "vpt-robot": {
    role: "Study framing & HRI experiment design",
    contributions: [
      "Condition definition: robot visual morphology (eyes / no eyes) × belief (can see / cannot see)",
      "Interpretation of altercentric intrusion outcomes for social robot design"
    ]
  },
  "campus-visual-beauty-service": {
    team: "Five-member user research studio team",
    contributions: [
      "Observation planning",
      "Field data collection",
      "FGI facilitation",
      "Insight synthesis",
      "Concept development for service opportunities"
    ]
  },
  "busking-performer-ux-design": {
    team: "Team 2, 2024-2 UX Design class",
    contributions: [
      "Observation and FGI planning and facilitation",
      "Synthesis of user behavior patterns",
      "Performer-centered interaction scenarios"
    ]
  },
  "xr-ay-contamination-prevention": {
    team: "Team-based UX design studio project",
    contributions: [
      "Problem framing",
      "Target-user definition",
      "Prior-work analysis",
      "Interaction concept linking contamination rules with immediate behavioral feedback"
    ]
  },
  "jeonsim-cheongchun-manchan": {
    type: "Color:ing 9기 전시 작품",
    team: "개인작",
    role: "기획부터 AR 구현까지",
    contributions: ["기획", "카드 디자인", "3D 모델링", "AR 구현", "체험 동선과 안내문 설계"],
    tools: ["Adobe Aero"],
    outcomes: ["Color:ing 9기 전시 \"전심전력 청춘예찬\" 출품"]
  },
  "gaenjigaeng-hipgaeng-dosa": {
    type: "Color:ing 8기 전시 작품",
    team: "개인작",
    role: "기획부터 사운드 구성까지",
    contributions: ["작품 기획", "도술서 스토리텔링", "Arduino 입력 설계", "TouchDesigner 구현", "사운드 구성"],
    tools: ["Arduino", "TouchDesigner"],
    outcomes: ["Color:ing 8기 전시 \"현실의 히어로\" 출품"]
  },
  "train-of-danger": {
    type: "Color:ing 8기 전시 작품",
    team: "팀작 (4인)",
    role: "팀 리더·PM, 게임 개발, 스토리텔링·굿즈 기획",
    contributions: ["팀원 모집과 일정 조율", "Ren'Py로 게임 개발", "전체 스토리텔링", "굿즈 기획"],
    tools: ["Ren'Py"],
    outcomes: ["Color:ing 8기 전시 \"현실의 히어로\" 출품"]
  }
};
