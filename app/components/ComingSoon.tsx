import Link from "next/link";
import { ChevronLeft, Hammer } from "lucide-react";
import { SiteHeader } from "./SiteHeader";

/**
 * 아직 구현되지 않은 여정 화면을 위한 최소 placeholder.
 * S001 역할 카드에서 실제로 이동해 데모 흐름이 끊기지 않게 하고,
 * 다음에 어떤 화면이 오는지 이름으로 알려준다. 해당 화면 목업이 만들어지면 교체된다.
 */
export function ComingSoon({
  screenId,
  title,
  description,
}: {
  screenId: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col items-center justify-center px-5 py-24 text-center md:px-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-md bg-surface text-caption">
          <Hammer size={24} strokeWidth={1.75} />
        </span>
        <p className="mt-5 text-[12px] font-medium tracking-wide text-caption">
          {screenId}
        </p>
        <h1 className="mt-1.5 text-[22px] font-bold leading-[1.36] text-foreground">
          {title}
        </h1>
        <p className="mt-2 max-w-[28rem] text-[14px] leading-relaxed text-muted">
          {description}
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-1 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ChevronLeft size={16} strokeWidth={2} />
          데모 홈으로 돌아가기
        </Link>
      </main>
    </div>
  );
}
