import { AlertTriangle, Check } from "lucide-react";
import {
  MATCHED_TOTAL,
  matchedSample,
  unmatched,
} from "./data";

function UnmatchedBanner({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-md border border-border-subtle bg-surface-dim p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle
            size={18}
            strokeWidth={2}
            className="shrink-0 text-warning"
            aria-hidden
          />
          <p className="text-[15px] text-foreground">
            {unmatched.length}명이 미매칭됐어요{" "}
            <span className="text-muted">(인사번호 확인 필요)</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="shrink-0 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {open ? "접기" : "검토"}
        </button>
      </div>

      {open && (
        <div className="mt-3 border-t border-border-subtle pt-3">
          <ul className="space-y-2">
            {unmatched.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between text-[14px]"
              >
                <span className="text-foreground">{u.name}</span>
                <span className="text-muted">{u.reason}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[14px] text-muted">
            이 인원은 이번 발급에서 제외돼요. 인사 정보를 확인한 뒤 다시 조회하면 포함할 수 있어요.
          </p>
        </div>
      )}
    </div>
  );
}

export function RosterList({
  reviewOpen,
  onToggleReview,
}: {
  reviewOpen: boolean;
  onToggleReview: () => void;
}) {
  const remaining = MATCHED_TOTAL - matchedSample.length;

  return (
    <div className="space-y-4">
      <UnmatchedBanner open={reviewOpen} onToggle={onToggleReview} />

      <div className="overflow-hidden rounded-md border border-border-subtle">
        <div className="flex items-center justify-between border-b border-border-subtle bg-surface-dim px-5 py-3">
          <p className="text-[15px] font-medium text-foreground">
            대상자 {MATCHED_TOTAL.toLocaleString("ko-KR")}명
          </p>
          <p className="text-[14px] text-muted">전원 선택됨</p>
        </div>
        <ul className="max-h-80 divide-y divide-border-subtle overflow-y-auto">
          {matchedSample.map((r) => (
            <li key={r.id} className="flex items-center gap-3 px-5 py-3">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-brand text-on-brand"
                aria-hidden
              >
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="text-[15px] text-foreground">{r.name}</span>
              <span className="text-[14px] text-muted">{r.org}</span>
            </li>
          ))}
        </ul>
        {remaining > 0 && (
          <p className="border-t border-border-subtle px-5 py-3 text-[14px] text-muted">
            외 {remaining.toLocaleString("ko-KR")}명 포함
          </p>
        )}
      </div>
    </div>
  );
}

export function RosterSkeleton() {
  return (
    <div className="overflow-hidden rounded-md border border-border-subtle" aria-hidden>
      <div className="border-b border-border-subtle bg-surface-dim px-5 py-3">
        <div className="h-4 w-24 rounded-sm bg-surface" />
      </div>
      <ul className="divide-y divide-border-subtle">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="flex items-center gap-3 px-5 py-3">
            <div className="h-5 w-5 shrink-0 rounded-sm bg-surface" />
            <div className="h-4 w-20 rounded-sm bg-surface" />
            <div className="h-3.5 w-24 rounded-sm bg-surface" />
          </li>
        ))}
      </ul>
    </div>
  );
}
