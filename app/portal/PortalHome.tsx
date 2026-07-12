"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, Bell, Search, Settings } from "lucide-react";
import { GROWTH_AREAS, toCells } from "../components/growth/frame";
import { GrowthMap, GrowthMapSkeleton } from "../components/growth/GrowthMap";
import { PERSONAS, type Persona } from "./personas";

type View = "default" | "loading" | "empty" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "empty", label: "빈 상태" },
  { id: "error", label: "오류" },
];

function StageDots({ stage }: { stage: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full ${i <= stage ? "bg-brand" : "bg-hairline"}`}
        />
      ))}
    </span>
  );
}

function TypeSwitch({
  value,
  onChange,
}: {
  value: Persona["id"];
  onChange: (id: Persona["id"]) => void;
}) {
  return (
    <div className="flex gap-1" role="tablist" aria-label="유형 전환">
      {PERSONAS.map((p) => (
        <button
          key={p.id}
          type="button"
          role="tab"
          aria-selected={value === p.id}
          onClick={() => onChange(p.id)}
          className={`h-8 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            value === p.id
              ? "bg-brand text-on-brand"
              : "bg-surface text-foreground hover:bg-hairline"
          }`}
        >
          {p.switchLabel}
        </button>
      ))}
    </div>
  );
}

export function PortalHome() {
  const router = useRouter();
  const [personaId, setPersonaId] = useState<Persona["id"]>("teacher");
  const [view, setView] = useState<View>("default");
  const [query, setQuery] = useState("");

  const persona = PERSONAS.find((p) => p.id === personaId)!;
  const cells = toCells(persona.earnedLevels);
  const q = query.trim();
  const areaIdx = GROWTH_AREAS.map((_, i) => i).filter(
    (i) => q === "" || GROWTH_AREAS[i].includes(q),
  );
  const openBadge = () => router.push("/portal/badge");

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center gap-4 px-5 md:px-6">
          <Link
            href="/"
            className="rounded-sm text-[22px] font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            SEN배지
          </Link>
          <TypeSwitch value={personaId} onChange={setPersonaId} />
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-[13px] text-muted sm:inline">{persona.name}</span>
            <span className="flex h-9 w-9 items-center justify-center text-caption" aria-hidden>
              <Bell size={20} strokeWidth={1.75} />
            </span>
            <span className="flex h-9 w-9 items-center justify-center text-caption" aria-hidden>
              <Settings size={20} strokeWidth={1.75} />
            </span>
          </div>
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

        <section className="pt-8">
          <h1 className="text-[22px] font-bold leading-[1.36] text-foreground">
            안녕하세요, {persona.name}
          </h1>
          {view !== "empty" && (
            <p className="mt-2 flex items-center gap-2 text-[14px] text-muted">
              내 역량 단계
              <span className="font-medium text-foreground">{persona.stageLabel}</span>
              <StageDots stage={persona.stage} />
            </p>
          )}
        </section>

        {view === "error" && (
          <div className="mt-6 rounded-md border border-border-subtle px-5 py-14 text-center">
            <p className="text-[15px] text-foreground">
              배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        )}

        {view === "empty" && (
          <div className="mt-8 rounded-md border border-dashed border-hairline px-5 py-14 text-center">
            <p className="text-[15px] text-foreground">아직 발급된 배지가 없어요.</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
              디지털 배지는 학습과 역량을 공식적으로 증명하는 기록이에요.
              <br />첫 연수를 이수하면 여기에 배지가 발급됩니다.
            </p>
          </div>
        )}

        {(view === "default" || view === "loading") && (
          <>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "보유 배지", value: persona.stats.held },
                { label: "이수 연수", value: persona.stats.courses },
                { label: "공유", value: persona.stats.shared },
              ].map((s) => (
                <div key={s.label} className="rounded-md border border-border-subtle p-4">
                  <p className="text-[13px] text-muted">{s.label}</p>
                  <p className="mt-1.5 text-[24px] font-bold leading-none text-foreground tabular-nums">
                    {view === "loading" ? "–" : s.value}
                  </p>
                </div>
              ))}
            </div>

            <section className="mt-8">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[17px] font-bold text-foreground">성장 지도</h2>
                <span className="text-[13px] text-muted">4단계 × 10개 영역</span>
              </div>
              <p className="mt-1 text-[13px] text-muted">
                획득한 배지가 나의 성장 좌표로 쌓여요. 칸을 누르면 배지를 확인할 수 있어요.
              </p>
              <div className="relative mt-4 max-w-[22rem]">
                <Search
                  size={16}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-caption"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="영역 검색 (예: 평가)"
                  aria-label="성장 영역 검색"
                  className="h-10 w-full rounded-sm border border-hairline bg-canvas pl-9 pr-3 text-[14px] text-foreground outline-none transition-colors placeholder:text-disabled focus:border-brand focus:ring-2 focus:ring-brand"
                />
              </div>
              <div className="mt-4">
                {view === "loading" ? (
                  <GrowthMapSkeleton />
                ) : (
                  <GrowthMap cells={cells} areas={areaIdx} onCellClick={openBadge} />
                )}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-[17px] font-bold text-foreground">최근 획득 배지</h2>
              {view === "loading" ? (
                <div className="mt-3 flex gap-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="w-24 shrink-0">
                      <div className="h-24 w-24 rounded-md bg-surface" />
                      <div className="mt-2 h-3.5 w-20 rounded-sm bg-surface" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                  {persona.recent.map((b) => (
                    <Link
                      key={b.id}
                      href="/portal/badge"
                      className="w-24 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <span className="flex h-24 w-24 items-center justify-center rounded-md bg-brand text-on-brand">
                        <Award size={30} strokeWidth={1.75} />
                      </span>
                      <span className="mt-2 block text-[13px] leading-snug text-foreground line-clamp-2">
                        {b.name}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
