import { WizardChrome } from "./WizardChrome";
import { BadgeDesign } from "./BadgeDesign";

/**
 * Screen S007 — 새 배지 발급 · 배지 설계/템플릿 (발급 마법사 1/4단계)
 * 템플릿 또는 처음부터 배지를 설계하고, OB3.0/W3C VC 표준 필드 매핑을 확인한다.
 */
export default function NewBadgePage() {
  return (
    <WizardChrome current={1}>
      <BadgeDesign />
    </WizardChrome>
  );
}
