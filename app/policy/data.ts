// S011 정책 대시보드 개요 더미 — 서울시교육청 체계를 단순화한 집계.

export type Kpi = { id: string; label: string; value: string; delta: string | null; up: boolean };

export const kpis: Kpi[] = [
  { id: "issued", label: "총 발급", value: "48,120", delta: "12%", up: true },
  { id: "participation", label: "참여 교원", value: "82%", delta: "5%p", up: true },
  { id: "avgStage", label: "평균 역량단계", value: "활용", delta: null, up: true },
  { id: "expert", label: "전문가 도달", value: "6%", delta: "1%p", up: true },
];

// 월별 발급 추이(1~12월)
export const trend = [2600, 2900, 3100, 3400, 3700, 3900, 4200, 4400, 4600, 4800, 5100, 5400];

// 영역별 참여율(%)
export const areaDist = [
  { area: "AI·디지털", value: 88 },
  { area: "콘텐츠 제작", value: 72 },
  { area: "수업 설계", value: 66 },
  { area: "디지털 시민성", value: 61 },
  { area: "협업·소통", value: 58 },
  { area: "평가·피드백", value: 54 },
  { area: "데이터 활용", value: 47 },
  { area: "생활·상담", value: 44 },
];

// 자치구별 참여율(%) — 형평성 격차(강남 92 … 도봉 61)
export const districts = [
  { name: "강남", rate: 92 }, { name: "서초", rate: 90 }, { name: "송파", rate: 87 },
  { name: "양천", rate: 85 }, { name: "노원", rate: 84 }, { name: "광진", rate: 83 },
  { name: "마포", rate: 82 }, { name: "성동", rate: 81 }, { name: "강동", rate: 80 },
  { name: "동작", rate: 79 }, { name: "영등포", rate: 78 }, { name: "용산", rate: 77 },
  { name: "서대문", rate: 76 }, { name: "종로", rate: 75 }, { name: "중구", rate: 74 },
  { name: "성북", rate: 73 }, { name: "동대문", rate: 72 }, { name: "관악", rate: 71 },
  { name: "구로", rate: 70 }, { name: "은평", rate: 68 }, { name: "강서", rate: 67 },
  { name: "금천", rate: 65 }, { name: "중랑", rate: 64 }, { name: "강북", rate: 62 },
  { name: "도봉", rate: 61 },
];

// 참여율 → 5단계 블루 램프(낮음=옅음, 높음=진함). 격차를 시각적으로 드러낸다.
export const HEAT_RAMP = ["#e8eefb", "#c7d7f5", "#8fb0ea", "#4f7fd6", "#175cd3"];

export function heatIndex(rate: number): number {
  if (rate >= 85) return 4;
  if (rate >= 78) return 3;
  if (rate >= 72) return 2;
  if (rate >= 66) return 1;
  return 0;
}
