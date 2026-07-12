// S004 AI 성장 추천 더미 — 4단계×10영역 프레임 위 규칙 기반(실 모델 아님).

export const diagnosis = {
  stageLabel: "활용",
  stage: 2,
  line: "활용 단계 완료까지 ‘평가’ 영역 배지 1개 남았어요.",
  /** 목표 지향 히어로(Coursera 'Master X to succeed as Y' 레이아웃 차용, 톤은 SEN) */
  goalArea: "평가·피드백",
  goalStage: "전문가",
};

/** 다음 목표 칸 좌표 [영역 인덱스, 단계 인덱스] — 성장 지도에 ✦로 표시 */
export const targets: [number, number][] = [
  [2, 1], // 평가·피드백 · 활용
  [5, 1], // 협업·소통 · 활용
];

/** 학습 경로 한 단계 — Coursera 'Course N of 5' 캐러셀 레이아웃에 대응 */
export type PathStep = {
  label: string;
  /** done=이수 완료 · current=지금 추천 · next=이어지는 다음 */
  kind: "done" | "current" | "next";
};

export type Recommendation = {
  id: string;
  badge: string;
  reason: string;
  course: string;
  /** '가장 알맞은 추천' 표시(Coursera Top recommendation 칩) */
  top?: boolean;
  /** 얻게 되는 역량(Coursera 'Skills you'll gain') */
  skills: string[];
  /** 사실형 메타 — 평점 대신(SEN: 과장 대신 사실) */
  level: string;
  duration: string;
  learners: string;
  /** 연수 경로 시퀀스 */
  path: PathStep[];
};

export const recommendations: Recommendation[] = [
  {
    id: "r1",
    badge: "평가·피드백 활용 배지",
    reason: "활용 단계 완료에 딱 1개 남았어요. 이 배지를 채우면 평가·피드백 영역이 다음 단계로 열려요.",
    course: "AI 기반 평가 실습 24h",
    top: true,
    skills: ["형성평가 설계", "AI 채점 활용", "피드백 루브릭", "학습 데이터 해석"],
    level: "활용 단계",
    duration: "약 24시간 · 3주 과정",
    learners: "동료 교원 1,240명 이수",
    path: [
      { label: "평가·피드백 기본", kind: "done" },
      { label: "AI 기반 평가 실습", kind: "current" },
      { label: "데이터 기반 피드백", kind: "next" },
      { label: "평가·피드백 심화", kind: "next" },
    ],
  },
  {
    id: "r2",
    badge: "협업·소통 활용 배지",
    reason: "최근 관심 영역이고, 동료 교원이 많이 이수했어요.",
    course: "디지털 협업 도구 워크숍 12h",
    skills: ["온라인 협업 설계", "공동 문서 운영", "학습 커뮤니티 촉진"],
    level: "활용 단계",
    duration: "약 12시간 · 2주 과정",
    learners: "동료 교원 860명 이수",
    path: [
      { label: "협업·소통 기본", kind: "done" },
      { label: "디지털 협업 도구 워크숍", kind: "current" },
      { label: "협업·소통 심화", kind: "next" },
    ],
  },
];
