import { ConsoleHeader } from "./ConsoleHeader";
import { IssuingConsole } from "./IssuingConsole";

/**
 * Screen S006 — 발급 콘솔 (현황 · 발급 시작)
 * 발급 현황 요약과 진행 중 배치를 보여주고 새 발급(S007)을 시작시킨다. (발급 여정 ①)
 */
export default function ConsolePage() {
  return (
    <div className="flex flex-1 flex-col">
      <ConsoleHeader />
      <IssuingConsole />
    </div>
  );
}
