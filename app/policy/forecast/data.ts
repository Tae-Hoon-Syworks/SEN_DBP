// S014 수요 예측 & 액션 더미 — 영역별 수요 vs 정원, 권고 액션, 환류.

export type Forecast = { area: string; demand: number; capacity: number };

export const forecasts: Forecast[] = [
  { area: "평가·피드백 심화", demand: 1240, capacity: 400 }, // 수요 >> 정원 (증설 후보)
  { area: "AI 심화", demand: 980, capacity: 900 }, // 수요 > 정원
  { area: "콘텐츠 제작 심화", demand: 620, capacity: 700 }, // 여유
];

export type Action = { id: string; title: string; basis: string; effect: string };

export const actions: Action[] = [
  {
    id: "a1",
    title: "평가 심화 연수 3회 증설",
    basis: "‘평가’ 영역 활용→심화 병목",
    effect: "병목 해소 · 예상 참여 +1,200명",
  },
  {
    id: "a2",
    title: "도봉구 직원 대상 기본과정 개설",
    basis: "도봉구 직원 참여율 49%",
    effect: "자치구·유형 참여 격차 완화",
  },
];
