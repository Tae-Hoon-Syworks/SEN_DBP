// S012 드릴다운 더미 — 자치구×유형 교차, 연수과정별 참여율, 미참여 세그먼트.

export const AVG_RATE = 82; // 청 평균 참여율

// 기준 변경(자치구) 옵션 + 참여율
export const districtInfo: Record<string, number> = {
  도봉: 61,
  강북: 62,
  금천: 65,
  강서: 67,
};

// 교차 분석: 자치구 × 대상 유형
export const crossTypes = ["교원", "학생", "직원"];
export const crossRates = [74, 58, 49]; // 직원 저조
export const crossIssued = [3210, 1880, 540];

// 연수과정별 참여율(%)
export const courses = [
  { name: "AI·디지털 기본", rate: 88 },
  { name: "콘텐츠 제작", rate: 52 },
  { name: "수업 설계", rate: 61 },
  { name: "평가·피드백", rate: 34 }, // 낮음
];

export const LOW_THRESHOLD = 50;
