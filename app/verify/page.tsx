import Link from "next/link";
import { Lock } from "lucide-react";
import { Verification } from "./Verification";

/**
 * Screen S010 — 외부 공개 검증 페이지
 * 외부인이 QR/공개 링크로 로그인 없이 배지의 진위·발행자·유효성을 확인한다.
 * 앱 chrome이 아닌 공개 페이지. S003·S005·S009의 검증/공유 링크가 모두 여기로 수렴.
 */
export default function VerifyPage() {
  return (
    <div className="flex flex-1 flex-col bg-surface-dim">
      <header className="sticky top-0 z-20 border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-14 w-full max-w-[600px] items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-sm text-[16px] font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              SEN배지
            </Link>
            <span className="text-[14px] text-muted">공개 검증</span>
          </div>
          <span className="flex items-center gap-1 text-[13px] text-caption">
            <Lock size={13} strokeWidth={2} aria-hidden />
            로그인 불필요
          </span>
        </div>
      </header>
      <Verification />
    </div>
  );
}
