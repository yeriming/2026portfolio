export type Publication = {
  year: string;
  venue: string;
  status: "Published" | "Under Review" | "Forthcoming";
  title: string;
  titleKo?: string;
  descriptionKo?: string;
  authors: { name: string; isMe?: boolean }[];
  doi?: string;
  pdf?: string;
  description: string;
};

export const publications: Publication[] = [
  {
    year: "2025",
    venue: "ACM CHI 2025 Student Design Competition",
    status: "Published",
    titleKo: "Le Petit Care: AI 기반 확장현실로 구현한 아동 맞춤형 ADHD 증상 관리 디자인",
    descriptionKo:
      "ACM CHI 2025 Student Design Competition 파이널리스트로 선정되어 발표한 논문입니다. 아동 중심 치료 디자인을 바탕으로 한 AI·XR 개입 콘셉트를 제안합니다.",
    title:
      "Le Petit Care: A Child-Attuned Design for Personalized ADHD Symptom Management Through AI-powered Extended Reality",
    authors: [
      { name: "Jaehyun Byun" },
      { name: "Chowon Joung" },
      { name: "Yerim Lee", isMe: true },
      { name: "Suyun Lee"},
      { name: "Wooky Won"}
    ],
    doi: "https://dl.acm.org/doi/10.1145/3706599.3720300",
    pdf: "/docs/le-petit-care-chi25.pdf",
    description: "Presents an AI-powered XR intervention concept grounded in child-centered therapeutic design."
  },
];
