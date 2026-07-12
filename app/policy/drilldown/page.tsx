import { Drilldown } from "./Drilldown";

/**
 * Screen S012 — 정책 대시보드 · 참여율·발급 드릴다운 (정책 여정 ②)
 * 자치구 × 대상 유형 교차와 연수과정별 참여율로 파고들어 미참여·정체 세그먼트를 도출한다.
 * 개인 명단 상세는 권한 게이트로 보호한다(집계만 제공).
 */
export default function DrilldownPage() {
  return <Drilldown />;
}
