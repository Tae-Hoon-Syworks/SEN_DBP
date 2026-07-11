import Link from "next/link";
import { Check, Clock } from "lucide-react";
import type { Batch } from "./data";

function StatusLabel({ batch }: { batch: Batch }) {
  if (batch.status === "pending") {
    return (
      <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-muted">
        <Clock size={14} strokeWidth={2} className="text-warning" aria-hidden />
        승인 대기 {batch.count}건
      </span>
    );
  }
  return (
    <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-muted">
      <Check size={14} strokeWidth={2} className="text-brand" aria-hidden />
      발급완료 · {batch.count}건
    </span>
  );
}

function BatchAction({ batch }: { batch: Batch }) {
  // 대기 배치는 마법사 재진입(이어서). 발급완료 배치 상세(보기)는 범위 밖 — 의도된 placeholder.
  if (batch.status === "pending") {
    return (
      <Link
        href="/console/new"
        className="inline-flex h-9 items-center rounded-sm border border-hairline bg-canvas px-4 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        이어서
      </Link>
    );
  }
  return (
    <span
      aria-disabled="true"
      title="배치 상세는 곧 제공돼요"
      className="inline-flex h-9 cursor-not-allowed items-center rounded-sm px-4 text-[14px] font-medium text-disabled"
    >
      보기
    </span>
  );
}

export function BatchList({ batches }: { batches: Batch[] }) {
  if (batches.length === 0) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-[14px] text-foreground">진행 중인 발급 배치가 없어요.</p>
        <p className="mt-1 text-[13px] text-muted">
          새 배지를 발급하면 여기에서 진행 상황을 확인할 수 있어요.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border-subtle">
      {batches.map((batch) => (
        <li
          key={batch.id}
          className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium text-foreground">
              {batch.course}
            </p>
            <StatusLabel batch={batch} />
          </div>
          <div className="shrink-0">
            <BatchAction batch={batch} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BatchListSkeleton() {
  return (
    <ul className="divide-y divide-border-subtle" aria-hidden>
      {Array.from({ length: 3 }).map((_, i) => (
        <li key={i} className="flex items-center justify-between px-5 py-4">
          <div>
            <div className="h-4 w-48 rounded-sm bg-surface" />
            <div className="mt-2.5 h-3.5 w-28 rounded-sm bg-surface" />
          </div>
          <div className="h-9 w-16 rounded-sm bg-surface" />
        </li>
      ))}
    </ul>
  );
}
