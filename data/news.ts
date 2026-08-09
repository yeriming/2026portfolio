export type NewsItem = {
  date: string;
  textKr: string;
  textEn: string;
  linkUrl?: string;
  linkLabel?: string;
};

export const newsItems: NewsItem[] = [
  {
    date: "2026.07",
    textKr: "이화여자대학교 컴퓨터공학과 HCI LAB에 학부연구생으로 합류했습니다(지도교수: 오유란 교수님).",
    textEn: "Joined HCI LAB at Ewha Womans University as an Undergraduate Researcher(Advisor: Prof. Uran Oh).",
    linkUrl: "https://hcil-ewha.github.io/homepage/",
    linkLabel: "HCI LAB Website"
  },
  {
    date: "2026.02",
    textKr: "삼성서울병원 소아응급의학과 전일제 연구원으로 합류했습니다.",
    textEn:
      "Started as a full-time Research Associate at the Department of Pediatric Emergency Medicine."
  },
  {
    date: "2025.10",
    textKr: "삼성서울병원 소아응급의학과 연구 인턴으로 참여했습니다(지도교수: 손명희 교수님).",
    textEn: "Joined Samsung Medical Center as a Research Intern in Pediatric Emergency Medicine, Samsung Medical Center(Advisor: Prof. Meong Hi Son)."
  },
  {
    date: "2025.07",
    textKr: "하버드대 영문학과 Martin Puchner 교수님과 협력하여 SophyBARA 프로젝트를 시작했습니다.",
    textEn:
      "Initiated the SophyBARA project in collaboration with Prof. Martin Puchner, Dept. of English and Comparative Literature, Harvard University."
  },
  {
    date: "2025.04",
    textKr: "ACM CHI 2025 Student Design Competition에서 파이널리스트로 발표했습니다. (요코하마, 일본)",
    textEn: "Presented at ACM CHI 2025 Student Design Competition as a Finalist (Yokohama, Japan)."
  },
  {
    date: "2025.03",
    textKr: "베를린자유대학교(철학) 교환학생으로 수학하고, TU Berlin에서 HCI 학점을 교류했습니다.",
    textEn: "Studied as an exchange student at Freie Universitat Berlin (Philosophy) with HCI credit exchange at TU Berlin."
  },
  {
    date: "2024.12",
    textKr: "XR Device Content Makeathon에서 과학기술정보통신부 장관상을 수상했습니다.",
    textEn: "Received the Minister of Science and ICT Award at the XR Device Content Makeathon."
  },
  {
    date: "2024.08",
    textKr: "서울대학교 기반 XR/AI 학회 XREAL의 리서치 리드로 활동을 시작했습니다.",
    textEn: "Became Research Lead at XREAL, an XR/AI society based at Seoul National University."
  },
  {
    date: "2022.12",
    textKr: "이화 소셜이코노미 스타트업 아카데미에서 Game Changer Award를 수상했습니다.",
    textEn: "Received the Game Changer Award at Ewha Social Economy Startup Academy."
  }
];
