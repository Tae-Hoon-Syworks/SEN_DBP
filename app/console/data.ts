// S006 발급 콘솔 더미 데이터 — 서울시교육청 체계를 단순화한 목업.

export type BatchStatus = "pending" | "completed";

export type Batch = {
  id: string;
  course: string;
  status: BatchStatus;
  /** pending: 승인 대기 건수, completed: 발급 완료 건수 */
  count: number;
};

export type IssuingSummary = {
  completed: number;
  pending: number;
  thisMonth: number;
};

export const summary: IssuingSummary = {
  completed: 1240,
  pending: 32,
  thisMonth: 180,
};

export const batches: Batch[] = [
  { id: "b1", course: "2026 AI·디지털 기본과정", status: "pending", count: 32 },
  { id: "b2", course: "평가·피드백 심화과정", status: "completed", count: 128 },
  { id: "b3", course: "디지털 콘텐츠 제작 입문", status: "pending", count: 54 },
];
