export type ThemeId = "worlds" | "characters" | "everyday" | "research";
export type RoleId = "insight" | "plan" | "design";

export const roles: { id: RoleId; label: string; description: string }[] = [
  { id: "insight", label: "Insight", description: "사람을 이해하는 일: 리서치와 분석." },
  { id: "plan", label: "Plan", description: "서비스, 콘텐츠, 캠페인을 기획하는 일." },
  { id: "design", label: "Design", description: "경험을 설계하고 직접 만드는 일." }
];

export const themes: { id: ThemeId; label: string; description: string }[] = [
  {
    id: "worlds",
    label: "Worlds We Love",
    description: "사랑하는 세계에 들어가 자신만의 이야기를 만드는 경험."
  },
  {
    id: "characters",
    label: "Characters We Connect With",
    description: "캐릭터 및 AI와 맺는 관계가 현실의 경험을 변화시키는 과정."
  },
  {
    id: "everyday",
    label: "Everyday Experiences, Reimagined",
    description: "일상과 물리적 공간을 새로운 방식으로 경험하고 재구성하기."
  },
  {
    id: "research",
    label: "Research & Service Practice",
    description: "인간을 이해하고 더 나은 서비스를 만들기 위한 실무적 탐구."
  }
];

export type WorkMeta = {
  themes: ThemeId[];
  /** What I did on the project: understanding people, planning, designing/making. */
  roles: RoleId[];
  /** 1-based position in Selected Work; omit when not featured. */
  featured?: number;
  /** Shorter display name for cards (the full title stays on the detail page). */
  shortTitle?: string;
  /** One-line description shown on cards; falls back to the project summary. */
  oneLiner?: string;
  /** English tagline for featured projects. */
  tagline?: string;
  /** Confirmed achievement shown on the card. */
  outcome?: string;
};

export const workMeta: Record<string, WorkMeta> = {
  fictory: {
    themes: ["worlds"], roles: ["plan", "design"],
    featured: 1,
    shortTitle: "Nworld",
    oneLiner: "웹툰 팬덤을 위한 AI 캐릭터챗 기반 2차 창작 플랫폼.",
    tagline: "What if the story didn't end when the last page did?"
  },
  abit: {
    themes: ["everyday"], roles: ["insight", "design"],
    featured: 2,
    shortTitle: "abit",
    oneLiner: "일상의 순간을 음성으로 모으고, 위치와 장소를 종합해 블로그 소재로 만들어 주는 피지컬 AI 키링과 앱.",
    tagline: "Bringing AI into the things we carry."
  },
  "samsung-hospital": {
    themes: ["characters"], roles: ["insight"],
    featured: 3,
    shortTitle: "Samsung Medical Center — Social Robot",
    oneLiner: "삼성서울병원에서 진행한 소아-소셜로봇 상호작용 연구 및 AI 캐릭터 콘텐츠 기획·운영.",
    tagline: "Building meaningful relationships with AI."
  },
  "le-petit-care": {
    themes: ["characters"], roles: ["plan", "design"],
    featured: 4,
    shortTitle: "Le Petit Care",
    oneLiner: "ADHD 아동을 위한 AI 기반 XR 개인 맞춤형 증상 관리 솔루션.",
    tagline: "Turning treatment into adventure.",
    outcome: "ACM CHI 2025 Student Design Competition Finalist"
  },
  "romanticeuro-ads": {
    themes: ["research"], roles: ["insight", "plan"],
    featured: 5,
    shortTitle: "RomanticEuro",
    oneLiner: "유럽 세미패키지 여행사와 진행한 산학협력 퍼포먼스 마케팅 프로젝트.",
    tagline: "Understanding audiences through data."
  },
  sophybara: { themes: ["characters"], roles: ["insight", "plan", "design"], shortTitle: "SophyBARA" },
  "acting-theory": { themes: ["characters"], roles: ["insight", "plan"] },
  "train-of-danger": { themes: ["worlds"], roles: ["plan", "design"], shortTitle: "위험한 열차" },
  "gaenjigaeng-hipgaeng-dosa": { themes: ["worlds"], roles: ["plan", "design"], shortTitle: "갠지갱! 힙갱도사 납시오" },
  "jeonsim-cheongchun-manchan": { themes: ["worlds"], roles: ["plan", "design"], shortTitle: "전심전력 청춘만찬" },
  "busking-performer-ux-design": { themes: ["everyday"], roles: ["insight", "design"], shortTitle: "Busking Experience Design" },
  "campus-visual-beauty-service": { themes: ["everyday"], roles: ["insight", "plan"], shortTitle: "Campus Visual Beauty" },
  "xreal-xmc-uxr-lab": { themes: ["research"], roles: ["plan", "design"], shortTitle: "Xnode" },
  "vpt-robot": { themes: ["research"], roles: ["insight"], shortTitle: "Visual Perspective Taking" },
  "mri-comb-scoping-review": { themes: ["research"], roles: ["insight"], shortTitle: "MRI Scoping Review" },
  "xr-ay-contamination-prevention": { themes: ["research"], roles: ["insight", "plan"], shortTitle: "XR-ay" }
};
