import { ForecastView } from "./ForecastView";

/**
 * Screen S014 — 정책 대시보드 · 수요 예측 & 액션 (정책 여정 ④)
 * 영역별 연수 수요 예측(수요 vs 정원)과 권고 액션으로 정책 판단을 닫고,
 * 그 판단이 교원 AI 추천(S004)으로 되돌아가는 양방향 환류(↺)를 명시한다. 데모 순환의 완결점.
 */
export default function ForecastPage() {
  return <ForecastView />;
}
