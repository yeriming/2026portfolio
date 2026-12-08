import { l, type L } from "@/lib/i18n";

export type CategoryId = "health" | "ai" | "business" | "creative" | "research";

export const categories: { id: CategoryId; label: string; description: L }[] = [
  { id: "health", label: "Health & Wellbeing", description: l("건강과 삶의 질을 위한 경험", "Experiences for health and quality of life") },
  { id: "ai", label: "AI & Emerging Technology", description: l("새로운 기술로 사람의 경험을 넓히는 시도", "Widening human experience with new technology") },
  { id: "business", label: "Service & Business", description: l("사용자 가치와 비즈니스 가치를 연결하는 프로젝트", "Connecting user value and business value") },
  { id: "creative", label: "Creative Experiences", description: l("상상력, 몰입, 인터랙션을 활용한 경험", "Imagination, immersion, and interaction") },
  { id: "research", label: "Research", description: l("사람의 행동과 경험에 대한 학술적 탐구", "Academic inquiry into behavior and experience") }
];

/** Language-independent facts; the words live in data/text.ts. */
export type WorkMeta = {
  categories: CategoryId[];
  capabilities: string[];
  /** 1-based position in Selected Work; omit when not featured. */
  featured?: number;
  /** English tagline for featured projects. */
  tagline?: string;
};

export const workMeta: Record<string, WorkMeta> = {
  fictory: {
    categories: ["ai", "business"],
    capabilities: ["Service Planning", "UX Research", "AI Interaction", "Product Design"],
    featured: 1,
    tagline: "What if the story didn't end when the last page did?"
  },
  abit: {
    categories: ["ai"],
    capabilities: ["Product Design", "AI Interaction", "Prototyping", "UX Research"],
    featured: 2,
    tagline: "Bringing AI into the things we carry."
  },
  "samsung-hospital": {
    categories: ["health", "ai", "research"],
    capabilities: ["UX Research", "AI Interaction", "Service Planning"],
    featured: 3,
    tagline: "Building meaningful relationships with AI."
  },
  "le-petit-care": {
    categories: ["health", "ai", "research"],
    capabilities: ["UX Research", "Service Planning", "Product Design"],
    featured: 4,
    tagline: "Turning treatment into adventure."
  },
  "romanticeuro-ads": {
    categories: ["business"],
    capabilities: ["Data Analysis", "Business Strategy", "Service Planning"],
    featured: 5,
    tagline: "Understanding audiences through data."
  },
  "nh-open-innovation": { categories: ["business", "ai"], capabilities: ["Business Strategy", "Market Research"] },
  "retail-ai-ma-valueup": { categories: ["business"], capabilities: ["Business Strategy", "Market Research"] },
  sophybara: { categories: ["ai", "research"], capabilities: ["AI Interaction", "Service Planning", "Prototyping"] },
  "xreal-xmc-uxr-lab": { categories: ["business", "ai"], capabilities: ["UX Research", "Service Planning", "Data Analysis"] },
  "xr-ay-contamination-prevention": { categories: ["health"], capabilities: ["UX Research", "Product Design"] },
  "vpt-robot": { categories: ["research"], capabilities: ["UX Research", "Data Analysis"] },
  "train-of-danger": { categories: ["creative"], capabilities: ["Service Planning", "Prototyping"] },
  "gaenjigaeng-hipgaeng-dosa": { categories: ["creative"], capabilities: ["Prototyping", "Product Design"] },
  "jeonsim-cheongchun-manchan": { categories: ["creative"], capabilities: ["Prototyping", "Product Design"] },
  "busking-performer-ux-design": { categories: ["creative"], capabilities: ["UX Research", "Product Design"] },
  "campus-visual-beauty-service": { categories: ["creative"], capabilities: ["UX Research", "Service Planning"] }
};

export type TrackId = "service" | "design" | "business";

/** Role-based views, linkable as /work?for=<id>. Slugs are in display order. */
export const tracks: { id: TrackId; label: string; intro: L; slugs: string[] }[] = [
  {
    id: "service",
    label: "Service Planning",
    intro: l("사용자 조사에서 출발해 서비스 컨셉과 화면, 프로토타입으로 구체화한 프로젝트입니다.", "Projects that start from user research and take shape as service concepts, screens, and prototypes."),
    slugs: ["fictory", "abit", "le-petit-care", "xreal-xmc-uxr-lab", "sophybara", "campus-visual-beauty-service"]
  },
  {
    id: "design",
    label: "Design",
    intro: l("사람의 경험을 조사하고 화면, 제품, 인터랙션으로 디자인한 프로젝트입니다.", "Projects where I studied people's experiences and designed screens, products, and interactions."),
    slugs: [
      "abit",
      "fictory",
      "le-petit-care",
      "xr-ay-contamination-prevention",
      "busking-performer-ux-design",
      "jeonsim-cheongchun-manchan",
      "gaenjigaeng-hipgaeng-dosa"
    ]
  },
  {
    id: "business",
    label: "Business & Operations",
    intro: l("시장과 데이터를 조사해 광고, 협력, 인수 전략의 근거를 만든 프로젝트입니다.", "Projects where I researched markets and data to ground advertising, partnership, and acquisition strategy."),
    slugs: ["romanticeuro-ads", "nh-open-innovation", "retail-ai-ma-valueup", "xreal-xmc-uxr-lab", "fictory"]
  }
];
