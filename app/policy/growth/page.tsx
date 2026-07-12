import { PolicyGrowth } from "./PolicyGrowth";

/**
 * Screen S013 — 정책 대시보드 · 역량 성장 분석 (정책 여정 ③)
 * 단계 이동 코호트(전년 대비)와 개인 지도의 집계인 청 전체 성장 지도로 병목 영역을 짚는다.
 * 청 전체 성장 지도는 S002/S004 개인 성장 지도와 같은 컴포넌트의 집계 — 개인↔청 환류의 시각 증명.
 */
export default function PolicyGrowthPage() {
  return <PolicyGrowth />;
}
