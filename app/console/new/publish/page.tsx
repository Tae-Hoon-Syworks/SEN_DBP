import { WizardChrome } from "../WizardChrome";
import { BadgePublish } from "./BadgePublish";

/**
 * Screen S009 — 새 배지 발급 · 발급 & 승인·표준 발행 (발급 마법사 3/4단계)
 * 일괄 발급 → 승인 게이트 → OB3.0/W3C VC 표준 발행. 크리덴셜 미리보기와
 * 지갑 자동 반영·공개 검증 링크 생성(환류)을 안내한다.
 */
export default function PublishPage() {
  return (
    <WizardChrome current={3}>
      <BadgePublish />
    </WizardChrome>
  );
}
