import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectOverview from "@/components/ProjectOverview";
import { projects } from "@/data/projects";

type ProjectDetailPageProps = {
  params: {
    slug: string;
  };
};

const koreanSummaries: Record<string, string> = {
  "le-petit-care":
    "Le Petit Care는 ADHD 아동을 위해 AI와 XR을 결합한 맞춤형 디지털 치료 경험을 제안하는 프로젝트입니다. 스토리텔링 기반 미션과 행동 신호 분석을 통해 아이의 몰입을 높이고, 진단 및 훈련 과정에서 낙인감을 줄이는 사용자 경험을 설계했습니다.",
  "vpt-robot":
    "이 프로젝트는 사회적 로봇과의 상호작용에서 사람이 로봇의 시점을 얼마나 자연스럽게 채택하는지 실험적으로 탐색합니다. 특히 로봇의 눈 유무와 시각적 신념 단서가 관점 수용에 미치는 영향을 분리해 분석해, HRI 설계에 필요한 핵심 단서를 제시합니다.",
  "samsung-hospital":
    "소아 병원 환경에서 규칙 기반 대화 로봇과 LLM 기반 대화 로봇이 아동 반응에 어떤 차이를 만드는지 비교한 연구입니다. 심리척도와 행동 관찰을 통합해 아동의 개인차 패턴을 해석하고, 임상 환경에 적합한 로봇 상호작용 설계 방향을 도출하고 있습니다.",
  sophybara:
    "SophyBARA는 철학 토론을 더 쉽게 참여할 수 있도록 설계한 AI 멀티에이전트 플랫폼입니다. 카피바라 페르소나 에이전트와 구조화된 토론 흐름을 통해 초심자도 질문을 확장하고 관점을 전환하도록 돕는 참여형 학습 경험을 만듭니다.",
  "xreal-xmc-uxr-lab":
    "Xnode는 XR 제작팀의 협업 병목을 줄이기 위한 AI 보조 협업 플랫폼입니다. 회의 맥락, 팀 용어, 프로젝트 히스토리를 연결해 질의응답과 요약을 지원하고, 역할 간 커뮤니케이션 비용을 줄이는 워크플로우를 목표로 합니다.",
  "acting-theory":
    "이 연구는 기존의 단순 역할 프롬프팅을 넘어, 연기 이론 기반으로 AI 페르소나의 일관성과 진정성을 높이는 프레임워크를 제안합니다. Given Circumstances, Super-objective 등 핵심 개념을 프롬프트 모듈로 변환해 캐릭터 응답의 맥락 적합성을 강화합니다.",
  "mri-comb-scoping-review":
    "소아 MRI 비진정 준비 중재를 COM-B 행동모델로 재해석한 스코핑 리뷰입니다. 기존 중재가 놓치고 있는 요소를 체계적으로 정리해, 더 안전하고 효과적인 소아 MRI 준비 프로그램 설계를 위한 이론 기반 가이드를 제공합니다.",
  fictory:
    "Nworld는 팬덤 사용자가 AI 캐릭터와 함께 에피소드형 채팅 서사를 공동 창작할 수 있도록 설계한 모바일 스토리텔링 플랫폼입니다. 사용자는 대화 흐름 안에서 장면 카드를 실시간으로 전환하고, 추천 캐릭터와 상호작용하며, 참여형 내러티브를 확장해 나갈 수 있습니다. 이 프로젝트는 몰입감, 창작 주도성, 반복 참여성을 동시에 높이는 팬덤 UX 구조를 목표로 합니다.",
  "campus-visual-beauty-service":
    "이 프로젝트는 이화여대 학생들이 교정의 시각적 아름다움을 어떻게 경험하고 즐기는지 탐색한 사용자 연구 기반 수업 프로젝트입니다. 비구조화/구조화 관찰, FGI, 설문을 통해 학생들이 계절·시간·날씨 같은 '변화'에 반응해 사진을 찍고 감정을 환기한다는 패턴을 도출했으며, 이를 바탕으로 실내에서도 자연의 변화를 체감할 수 있는 서비스 방향을 제안했습니다.",
  "busking-performer-ux-design":
    "이 프로젝트는 2024-2 UX 디자인 수업에서 진행한 팀 기반 사용자경험 디자인 과제로, 버스킹 공연자가 공연 중 관객 반응을 유지하고 상호작용을 확장하기 어려운 문제를 사용자 연구로 분석한 작업입니다. 관찰·FGI·행동 도출·시나리오 설계를 통해 공연 맥락별 UX 개입안을 정리했으며, 공간증강현실(SAR)과 플로팅 홀로그램 개념을 활용한 공연 경험 시나리오를 제안했습니다.",
  abit:
    "abit은 일상 경험을 블로그 글로 옮기는 과정을 더 쉽게 만드는 키링과 앱 프로젝트입니다. 최근 글쓰기를 미룬 20대 여성 30명의 설문과 6명의 FGI에서 29명이 사진을 찍었지만 14명이 자료를 고르고 정리하는 번거로움에 글쓰기를 멈췄다는 점을 확인했고, 키링은 기억할 순간을 표시하고 앱은 시간과 장소를 기준으로 사진·음성·메모를 소재로 묶어 보여 주도록 설계했습니다. 프로토타입에는 Amplitude를 연결해 참가자 6명의 조작을 이벤트로 분석했습니다. 6명 모두 소재를 선택해 글쓰기를 시작했고 글에 담은 자료는 평균 7.2개였으며, 5명이 글을 등록해 평균 7.9분이 걸렸습니다. 5명이 자료를 삭제하고 5명이 작성 중 자료를 불러와 필요한 자료만 추려 썼고, 편집 중 글이 사라지는 문제 같은 개선점도 이벤트와 인터뷰에서 찾았습니다. 혼자 진행한 졸업 프로젝트로 조사, 설계, 프로토타입 제작, 분석을 모두 맡았습니다.",
  "romanticeuro-ads":
    "유럽 세미패키지 여행사 로맨틱유로와 진행한 산학협력 퍼포먼스 마케팅 프로젝트입니다. 팀원마다 다른 기간과 기준으로 조사한 자료를 하나로 통합해 광고 가설을 세웠고, 대표님이 말한 차별점(\"동유럽에서도 스위스뷰를 볼 수 있다\")이 실제 광고 반응으로 이어지는지 확인하는 소재 A/B 테스트를 설계했습니다. 광고 소재 영상(릴스)은 모두 직접 제작했고, 랜딩 페이지에서 무엇을 측정할지(상담 버튼 클릭 위치, 스크롤 깊이 등)를 정해 Amplitude와 메타 픽셀 계측을 요구한 뒤 GitHub와 Vercel로 배포했습니다. 1차 광고에서 카톡 상담 클릭당 비용(CPA)은 팀이 정한 목표 대비 약 79% 낮게 나와 KPI를 달성했습니다. 소재 A/B에서는 가설과 반대로 스위스뷰를 강조하지 않은 소재의 링크 CTR이 강조한 소재보다 약 34% 높았고, 팀 회고에서 비교하려던 변수와 실제로 비교된 변수가 분리되지 않았다는 점을 확인했습니다. 그래서 2차 광고는 관계 강조 여부 한 가지만 바꾸도록 소재를 다시 설계했습니다.",
  "jeonsim-cheongchun-manchan":
    "전심전력 청춘만찬은 이화여대 전시 동아리 Color:ing 9기 전시 \"전심전력 청춘예찬\"에 출품한 개인작입니다. 같은 청춘을 보낸 관람객이 공통으로 공유하는 기억으로 학교 급식을 골라, 급식 메뉴 12종을 감정 속성과 스탯을 가진 게임 카드로 만들었습니다. 카드 뒷면 QR을 스마트폰으로 인식하면 급식판 위에 해당 메뉴가 3D AR로 소환됩니다. 체험 안내는 학교 가정통신문 형식으로 만들어 세계관을 유지하면서 5단계 사용법과 카메라 권한 안내까지 한 장에 전달했습니다. 기획부터 카드 디자인, 3D 모델링, AR 구현까지 혼자 진행했고, 관람객이 급식의 추억을 꺼내며 \"그땐 급식 하나에도 전심전력이었는데\"라고 말해 주었습니다.",
  "gaenjigaeng-hipgaeng-dosa":
    "갠지갱! 힙갱도사 납시오는 Color:ing 8기 전시 \"현실의 히어로\"에 출품한 개인작으로, 국악의 아름다움이 일상을 아름답게 만들 수 있는 힘을 인터랙티브 미디어 아트로 보여 주는 작품입니다. 관객이 3색 버튼과 터치 센서를 조작하면 꽹과리, 장구, 북, 징 소리와 그래픽이 반응합니다. 네 악기를 4방위 신수와 천둥번개, 비, 구름, 바람에 대응시킨 도술서 형태의 관람 가이드로 관객이 순서대로 체험하며 힙갱도사가 되도록 설계했습니다. 여러 센서를 실험한 뒤 쉽게 조작할 수 있는 버튼과 터치 입력으로 수렴했고, Arduino와 TouchDesigner 구현까지 혼자 진행했습니다. 관객이 \"국악이 이토록 매력 있는 음악인지 처음 알았다\"고 말해 주었습니다.",
  "train-of-danger":
    "위험한 열차는 Color:ing 8기 전시 \"현실의 히어로\"의 팀 프로젝트(4인)로, \"지하철 1호선 빌런\" 밈을 소재로 한 선택형 텍스트 노벨 게임입니다. 플레이어는 빌런마다 퇴치하거나 회개시키는 선택지를 고르고, 선택에 따라 엔딩이 달라집니다. 팀 리더 겸 PM으로 일정을 조율하고 Ren'Py로 게임을 개발했으며 전체 스토리텔링과 굿즈 기획을 맡았습니다. 기획에서 개발로 넘어갈 때 BGM, 표정, 분기 같은 구현 정보가 빠지는 문제를 요구사항 표로 정리해 해결했습니다. 게임 속 요소를 투명 포카와 띠부 스티커로 옮겨 전시 공간, 게임, 굿즈가 하나의 세계관으로 이어지게 했고, 관람객이 이 연결 덕분에 스토리를 더 잘 느꼈다고 말해 주었습니다.",
  "xr-ay-contamination-prevention":
    "XR-ay는 수술실 멸균 환경에서 발생할 수 있는 오염 상황을 실시간으로 인지하고 예방하도록 돕는 XR 피드백 시스템 제안 프로젝트입니다. 수술장에 익숙하지 않은 학습자를 타깃으로 오염 위험 행동과 멸균 경계 인지 문제를 분석하고, VR 기반 시뮬레이션 프로토타이핑을 통해 AR 확장 가능한 상호작용 구조를 설계했습니다."
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        return `https://www.youtube.com${parsed.pathname}?rel=0`;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
  } catch {
    return null;
  }

  return null;
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const visualImages =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.posterImage
        ? [project.posterImage]
        : [];
  const keyVisualVideoUrl = project.keyVisualYouTubeUrl ?? project.videoUrl;
  const embeddedVideoUrl = keyVisualVideoUrl ? getYouTubeEmbedUrl(keyVisualVideoUrl) : null;
  const koreanSummary =
    koreanSummaries[project.slug] ??
    "이 프로젝트는 사람 중심의 AI·HCI 관점에서 문제를 정의하고, 사용자 경험과 상호작용 품질을 높이기 위한 설계 방향을 탐색합니다.";

  return (
    <div className="page-shell">
      <section className="content-zone border-b border-border pb-12">
        <p className="type-meta text-text-secondary">{project.period}</p>
        <h1 className="page-title type-page-title mt-3 text-text-primary">{project.title}</h1>
        <div className="type-meta mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.paperLink ? (
            <a href={project.paperLink} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              DOI
            </a>
          ) : null}
          {project.pdfLink ? (
            <a href={project.pdfLink} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              PDF
            </a>
          ) : null}
          {keyVisualVideoUrl ? (
            <a href={keyVisualVideoUrl} target="_blank" rel="noreferrer" className="type-cta underline underline-offset-4">
              Video
            </a>
          ) : null}
        </div>
        <div className="mt-7 space-y-3">
          <p className="type-timeline-main text-text-primary">{koreanSummary}</p>
          <p className="type-timeline-sub text-text-primary">{project.summary}</p>
        </div>
        <ProjectOverview project={project} />
      </section>

      <section className="content-zone py-12">
        {embeddedVideoUrl ? (
          <div className="overflow-hidden bg-primary-subtle">
            <div className="aspect-video w-full">
              <iframe
                src={embeddedVideoUrl}
                title={`${project.title} key visual video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ) : null}
        {visualImages.length > 0 ? (
          <div className="mt-4 grid gap-4 grid-cols-1">
            {visualImages.map((imageSrc, index) => (
              <div key={`${imageSrc}-${index}`} className="overflow-hidden bg-primary-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc} alt={`${project.title} visual ${index + 1}`} className="block h-auto w-full object-contain" />
              </div>
            ))}
          </div>
        ) : !embeddedVideoUrl ? (
          <div className="h-64 bg-primary-subtle" />
        ) : null}
      </section>

      <div className="content-zone">
        <Link
          href="/work"
          className="type-cta text-black hover:!text-black"
        >
          ← Back to Work
        </Link>
      </div>
    </div>
  );
}
