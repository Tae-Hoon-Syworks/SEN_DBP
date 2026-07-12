import { WizardChrome } from "../WizardChrome";
import { RecipientRegistration } from "./RecipientRegistration";

/**
 * Screen S008 — 새 배지 발급 · 대상자 등록 (발급 마법사 2/4단계)
 * 연수 시스템 연계로 이수 완료자를 자동 조회해 대상자를 채우고, 미매칭을 분리 검토한다.
 */
export default function RecipientsPage() {
  return (
    <WizardChrome current={2}>
      <RecipientRegistration />
    </WizardChrome>
  );
}
