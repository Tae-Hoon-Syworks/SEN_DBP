import { Settings } from "lucide-react";
import { Wordmark } from "../components/Wordmark";

/**
 * 발급 콘솔 chrome — "SEN배지 콘솔" + 발급 담당자·팀 + 설정.
 * 워드마크는 데모 홈(S001)으로 복귀. 상시 운영되는 콘솔의 첫인상 chrome.
 */
export function ConsoleHeader() {
  return (
    <header className="border-b border-border-subtle bg-canvas">
      <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center justify-between px-5 md:px-6">
        <div className="flex items-baseline gap-2">
          <Wordmark />
          <span className="text-[15px] font-medium text-foreground">콘솔</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-[13px] text-muted sm:inline">
            발급 담당자 · 연수기획팀
          </span>
          <button
            type="button"
            aria-label="설정"
            className="flex h-9 w-9 items-center justify-center rounded-sm text-caption transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Settings size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}
