import type { IssuingSummary } from "./data";

const labels: { key: keyof IssuingSummary; label: string }[] = [
  { key: "completed", label: "발급 완료" },
  { key: "pending", label: "승인 대기" },
  { key: "thisMonth", label: "이번 달 발급" },
];

export function StatSummary({ summary }: { summary: IssuingSummary }) {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {labels.map(({ key, label }) => (
        <div
          key={key}
          className="rounded-md border border-border-subtle bg-canvas p-5"
        >
          <dt className="text-[13px] text-muted">{label}</dt>
          <dd className="mt-2 text-[28px] font-bold leading-none tracking-tight text-foreground tabular-nums">
            {summary[key].toLocaleString("ko-KR")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function StatSummarySkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-hidden>
      {labels.map(({ key }) => (
        <div key={key} className="rounded-md border border-border-subtle bg-canvas p-5">
          <div className="h-3.5 w-16 rounded-sm bg-surface" />
          <div className="mt-3 h-7 w-24 rounded-sm bg-surface" />
        </div>
      ))}
    </div>
  );
}
