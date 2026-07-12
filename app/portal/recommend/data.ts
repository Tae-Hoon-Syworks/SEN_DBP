// S004 AI 성장 추천 더미 — 4단계×10영역 프레임 위 규칙 기반(실 모델 아님).

export const diagnosis = {
  stageLabel: "활용",
  stage: 2,
  line: "활용 단계 완료까지 ‘평가’ 영역 배지 1개 남았어요.",
};

/** 다음 목표 칸 좌표 [영역 인덱스, 단계 인덱스] — 성장 지도에 ✦로 표시 */
export const targets: [number, number][] = [
  [2, 1], // 평가·피드백 · 활용
  [5, 1], // 협업·소통 · 활용
];

export type Recommendation = {
  id: string;
  badge: string;
  reason: string;
  course: string;
};

export const recommendations: Recommendation[] = [
  {
    id: "r1",
    badge: "평가·피드백 활용 배지",
    reason: "활용 단계 완료에 딱 1개 남았어요.",
    course: "AI 기반 평가 실습 24h",
  },
  {
    id: "r2",
    badge: "협업·소통 활용 배지",
    reason: "최근 관심 영역이고, 동료 교원이 많이 이수했어요.",
    course: "디지털 협업 도구 워크숍 12h",
  },
];
