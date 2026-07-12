import { Wordmark } from "./Wordmark";

/**
 * 데모 글로벌 바 — 워드마크 + "제안 시연용 데모" 라벨.
 * 데모 허브(S001)와 아직 준비 중인 여정 화면(placeholder)에서 공유하는 chrome.
 * 각 여정 화면이 구현되면 화면별 상단 chrome으로 대체된다.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-border-subtle bg-canvas">
      <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center justify-between px-5 md:px-6">
        <Wordmark />
        <span className="text-[13px] leading-none text-caption">제안 시연용 데모</span>
      </div>
    </header>
  );
}
