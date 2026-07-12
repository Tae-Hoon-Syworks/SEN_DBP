"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { batches, summary } from "./data";
import { StatSummary, StatSummarySkeleton } from "./StatSummary";
import { BatchList, BatchListSkeleton } from "./BatchList";

type DemoState = "default" | "loading" | "empty" | "error";

const demoStates: { id: DemoState; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "empty", label: "빈 상태" },
  { id: "error", label: "오류" },
];

function StateSwitcher({
  value,
  onChange,
}: {
  value: DemoState;
  onChange: (state: DemoState) => void;
}) {
  return (
    <div className="mb-6 flex items-center gap-3 border-y border-border-subtle py-3">
      <span className="text-[13px] text-caption">상태 미리보기</span>
      <div className="flex flex-wrap gap-1">
        {demoStates.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            aria-pressed={value === s.id}
            className={`h-7 rounded-full px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              value === s.id
                ? "bg-foreground text-canvas"
                : "bg-surface text-foreground hover:bg-hairline"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function IssuingConsole() {
  const [state, setState] = useState<DemoState>("default");

  return (
    <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
      <div className="flex flex-col gap-4 pt-8 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[23px] font-bold leading-[1.36] text-foreground">
            발급 현황
          </h1>
          <p className="mt-1 text-[15px] text-muted">
            이수자에게 배지를 발급하고, 표준 크리덴셜로 공식 발행해요.
          </p>
        </div>
        <Link
          href="/console/new"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-sm bg-brand px-5 text-[16px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Plus size={18} strokeWidth={2.25} />
          새 배지 발급
        </Link>
      </div>

      <StateSwitcher value={state} onChange={setState} />

      {state === "error" ? (
        <div className="rounded-md border border-border-subtle px-5 py-14 text-center">
          <p className="text-[16px] text-foreground">
            발급 현황을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
          </p>
          <button
            type="button"
            onClick={() => setState("default")}
            className="mt-3 rounded-sm text-[15px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            다시 시도
          </button>
        </div>
      ) : (
        <>
          {state === "loading" ? (
            <StatSummarySkeleton />
          ) : (
            <StatSummary summary={summary} />
          )}

          <section className="mt-8">
            <h2 className="text-[16px] font-bold text-foreground">
              진행 중인 발급 배치
            </h2>
            <div className="mt-3 overflow-hidden rounded-md border border-border-subtle">
              {state === "loading" ? (
                <BatchListSkeleton />
              ) : (
                <BatchList batches={state === "empty" ? [] : batches} />
              )}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
