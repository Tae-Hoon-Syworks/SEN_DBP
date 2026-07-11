import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ConsoleHeader } from "../ConsoleHeader";
import { WizardSteps } from "./WizardSteps";
import { BadgeDesign } from "./BadgeDesign";

/**
 * Screen S007 — 새 배지 발급 · 배지 설계/템플릿 (발급 마법사 1/4단계)
 * 템플릿 또는 처음부터 배지를 설계하고, OB3.0/W3C VC 표준 필드 매핑을 확인한다.
 */
export default function NewBadgePage() {
  return (
    <div className="flex flex-1 flex-col">
      <ConsoleHeader />
      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="pt-6">
          <Link
            href="/console"
            className="inline-flex items-center gap-1 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            발급 콘솔
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-center md:justify-between">
          <h1 className="text-[22px] font-bold leading-[1.36] text-foreground">
            새 배지 발급
          </h1>
          <WizardSteps current={1} />
        </div>
        <BadgeDesign />
      </main>
    </div>
  );
}
