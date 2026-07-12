// S005 포트폴리오 만들기 더미 — 골라 담을 배지 + 자동 요약 규칙.

export type SelectableBadge = {
  id: string;
  name: string;
  area: string;
  level: string;
};

const LEVEL_ORDER = ["기본", "활용", "심화", "전문가"];

export const badges: SelectableBadge[] = [
  { id: "b1", name: "디지털 교수학습", area: "AI·디지털", level: "활용" },
  { id: "b2", name: "AI 활용 수업", area: "AI·디지털", level: "활용" },
  { id: "b3", name: "평가·피드백 기본", area: "평가·피드백", level: "기본" },
  { id: "b4", name: "콘텐츠 제작 활용", area: "콘텐츠 제작", level: "활용" },
  { id: "b5", name: "수업 설계 기본", area: "수업 설계", level: "기본" },
  { id: "b6", name: "협업·소통 기본", area: "협업·소통", level: "기본" },
];

export const DEFAULT_SELECTED = ["b1", "b2", "b3"];
export const DEFAULT_TITLE = "AI·디지털 교수 전문성";
export const SHARE_URL = "sen-badge.kr/p/kimseoul-ai";

function mostFrequent(values: string[], order?: string[]): string {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best = values[0];
  let bestCount = 0;
  for (const [value, count] of counts) {
    const higher =
      count > bestCount ||
      (count === bestCount && order && order.indexOf(value) > order.indexOf(best));
    if (higher) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

/** 자동 요약: 대표 단계 · 배지 개수 · 중심 영역 */
export function summarize(selected: SelectableBadge[]): string | null {
  if (selected.length === 0) return null;
  const level = mostFrequent(
    selected.map((b) => b.level),
    LEVEL_ORDER,
  );
  const area = mostFrequent(selected.map((b) => b.area));
  return `${level} 단계 · 배지 ${selected.length}개 · ${area} 영역 중심`;
}
