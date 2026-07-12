import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ConsoleHeader } from "../ConsoleHeader";
import { WizardSteps } from "./WizardSteps";

/**
 * 발급 마법사 공통 chrome — 콘솔 헤더 + 발급 콘솔 복귀 링크 + 타이틀 + 진행 인디케이터.
 * S007~S009가 current만 바꿔 재사용한다.
 */
export function WizardChrome({
  current,
  children,
}: {
  current: number;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <ConsoleHeader />
      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="pt-6">
          <Link
            href="/console"
            className="inline-flex items-center gap-1 rounded-sm text-[14px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            발급 콘솔
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-center md:justify-between">
          <h1 className="text-[23px] font-bold leading-[1.36] text-foreground">
            새 배지 발급
          </h1>
          <WizardSteps current={current} />
        </div>
        {children}
      </main>
    </div>
  );
}
