"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, ChevronRight, Download } from "lucide-react";
import { kpis, trend } from "./data";
import { TrendChart } from "./charts/TrendChart";
import { AreaBars } from "./charts/AreaBars";
import { DistrictHeatmap } from "./charts/DistrictHeatmap";

type View = "default" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

const filterCls =
  "h-9 rounded-sm border border-hairline bg-canvas px-3 text-[14px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border-subtle p-5">
      <h2 className="text-[16px] font-bold text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function PolicyOverview() {
  const router = useRouter();
  const [view, setView] = useState<View>("default");
  const [exported, setExported] = useState(false);
  const drill = () => router.push("/policy/drilldown");

  function exportReport() {
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1080px] flex-wrap items-center gap-3 px-5 md:px-6">
          <Link
            href="/"
            className="rounded-sm text-[19px] font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            SEN배지
          </Link>
          <span className="text-[14px] text-muted">정책</span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <select aria-label="유형" defaultValue="교원" className={filterCls}>
              <option>전체</option>
              <option>교원</option>
              <option>학생</option>
              <option>직원</option>
            </select>
            <select aria-label="자치구" defaultValue="전체 자치구" className={filterCls}>
              <option>전체 자치구</option>
              <option>강남</option>
              <option>도봉</option>
            </select>
            <select aria-label="연도" defaultValue="2026" className={filterCls}>
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
            <button
              type="button"
              onClick={exportReport}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-3 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Download size={15} strokeWidth={2} />
              {exported ? "내보내기 요청됨" : "내보내기"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="text-[13px] text-caption">상태 미리보기</span>
          <div className="flex flex-wrap gap-1">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                aria-pressed={view === v.id}
                className={`h-7 rounded-full px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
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
            <p className="text-[16px] text-foreground">데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[15px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        ) : (
          <>
            {/* KPI 히어로 */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {kpis.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={drill}
                  className="rounded-lg border border-border-subtle p-4 text-left transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <p className="text-[14px] text-muted">{k.label}</p>
                  <p className="mt-1.5 text-[27px] font-bold leading-none text-foreground tabular-nums">
                    {view === "loading" ? "–" : k.value}
                  </p>
                  {k.delta && view !== "loading" && (
                    <p className="mt-2 inline-flex items-center gap-0.5 text-[13px] text-muted">
                      <ArrowUp size={12} strokeWidth={2.5} />
                      {k.delta}
                    </p>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card title="발급 추이">
                {view === "loading" ? (
                  <div className="h-32 rounded-md bg-surface" aria-hidden />
                ) : (
                  <TrendChart data={trend} />
                )}
              </Card>
              <Card title="영역별 참여율">
                {view === "loading" ? (
                  <div className="h-32 rounded-md bg-surface" aria-hidden />
                ) : (
                  <AreaBars onSelect={drill} />
                )}
              </Card>
            </div>

            <section className="mt-4 rounded-lg border border-border-subtle p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-bold text-foreground">자치구별 참여율</h2>
                <button
                  type="button"
                  onClick={drill}
                  className="inline-flex items-center gap-0.5 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  자세히
                  <ChevronRight size={15} strokeWidth={2.25} />
                </button>
              </div>
              <p className="mt-1 text-[14px] text-muted">
                자치구 간 참여율 격차가 드러나요. 칸을 누르면 드릴다운해요.
              </p>
              <div className="mt-4">
                {view === "loading" ? (
                  <div className="h-56 rounded-md bg-surface" aria-hidden />
                ) : (
                  <DistrictHeatmap onSelect={drill} />
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
