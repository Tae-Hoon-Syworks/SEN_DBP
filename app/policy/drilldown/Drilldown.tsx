"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Lightbulb, Lock } from "lucide-react";
import { AVG_RATE, courses, districtInfo, LOW_THRESHOLD } from "./data";
import { CrossTable } from "./CrossTable";

type View = "default" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

export function Drilldown() {
  const router = useRouter();
  const [view, setView] = useState<View>("default");
  const [district, setDistrict] = useState("도봉");
  const [gateOpen, setGateOpen] = useState(false);
  const rate = districtInfo[district];
  const maxCourse = Math.max(...courses.map((c) => c.rate));

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1080px] flex-wrap items-center gap-3 px-5 md:px-6">
          <Link
            href="/policy"
            className="inline-flex items-center gap-1 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            개요
          </Link>
          <span className="text-[15px] font-medium text-foreground">
            {district}구 · 참여율 {rate}%
            <span className="ml-1.5 text-[13px] font-normal text-muted">(청 평균 {AVG_RATE}%)</span>
          </span>
          <select
            aria-label="기준 자치구 변경"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="ml-auto h-9 rounded-sm border border-hairline bg-canvas px-3 text-[13px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
          >
            {Object.keys(districtInfo).map((d) => (
              <option key={d} value={d}>
                {d}구
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="text-[12px] text-caption">상태 미리보기</span>
          <div className="flex flex-wrap gap-1">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                aria-pressed={view === v.id}
                className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  view === v.id ? "bg-foreground text-canvas" : "bg-surface text-foreground hover:bg-hairline"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {view === "error" ? (
          <div className="mt-6 rounded-md border border-border-subtle px-5 py-14 text-center">
            <p className="text-[15px] text-foreground">데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        ) : view === "loading" ? (
          <div className="mt-6 grid gap-4 lg:grid-cols-2" aria-hidden>
            <div className="h-52 rounded-lg bg-surface" />
            <div className="h-52 rounded-lg bg-surface" />
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <section className="rounded-lg border border-border-subtle p-5">
                <h2 className="text-[15px] font-bold text-foreground">교차 분석: 자치구 × 대상 유형</h2>
                <div className="mt-4">
                  <CrossTable />
                </div>
              </section>

              <section className="rounded-lg border border-border-subtle p-5">
                <h2 className="text-[15px] font-bold text-foreground">연수과정별 참여율</h2>
                <ul className="mt-4 space-y-2.5">
                  {courses.map((c) => {
                    const low = c.rate < LOW_THRESHOLD;
                    return (
                      <li key={c.name}>
                        <div className="flex items-baseline justify-between">
                          <span className="text-[13px] text-foreground">
                            {c.name}
                            {low && <span className="ml-1.5 text-[12px] font-medium text-warning">낮음</span>}
                          </span>
                          <span className="text-[13px] tabular-nums text-muted">{c.rate}%</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface">
                          <div
                            className={`h-full rounded-full ${low ? "bg-warning" : "bg-brand"}`}
                            style={{ width: `${(c.rate / maxCourse) * 100}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <section className="mt-4 rounded-lg border border-border-subtle bg-surface-dim p-5">
              <div className="flex items-start gap-2.5">
                <Lightbulb size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="text-[13px] text-muted">미참여 세그먼트</p>
                  <p className="mt-0.5 text-[16px] font-bold text-foreground">
                    {district}구 직원 · 평가 영역
                  </p>
                </div>
              </div>

              <div className="mt-4">
                {gateOpen ? (
                  <div className="flex items-start gap-2 rounded-md border border-border-subtle bg-canvas p-3">
                    <Lock size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-caption" aria-hidden />
                    <p className="text-[13px] leading-relaxed text-muted">
                      개인 식별 명단은 접근 권한이 필요합니다. 현재 버전에서는 개인정보 보호를 위해 집계만 제공돼요.
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setGateOpen(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-4 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Lock size={15} strokeWidth={2} />
                    명단 보기
                  </button>
                )}
              </div>
            </section>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <button
                type="button"
                onClick={() => router.push("/policy/growth")}
                className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                역량 성장 분석 보기
                <ChevronRight size={18} strokeWidth={2.25} />
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
