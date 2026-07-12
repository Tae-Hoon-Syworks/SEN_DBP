// 성장 프레임 — 4단계 × 10개 내용 영역. S002 개인 지도 · S004 추천 · S013 청 전체 집계가 공유하는 시각 언어.

export const GROWTH_LEVELS = ["기본", "활용", "심화", "전문가"] as const;

export const GROWTH_AREAS = [
  "AI·디지털",
  "콘텐츠 제작",
  "평가·피드백",
  "수업 설계",
  "데이터 활용",
  "협업·소통",
  "디지털 시민성",
  "생활·상담",
  "에듀테크 도구",
  "교육과정 연계",
] as const;

export type CellVariant = "earned" | "locked" | "target";

/** 영역별 획득 단계 수(earnedLevels)를 셀 매트릭스로 변환한다. */
export function toCells(earnedLevels: number[]): CellVariant[][] {
  return earnedLevels.map((earned) =>
    GROWTH_LEVELS.map((_, level) => (level < earned ? "earned" : "locked")),
  );
}
