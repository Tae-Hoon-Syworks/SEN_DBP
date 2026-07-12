"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, BadgeCheck, ChevronRight, Pencil, Search } from "lucide-react";
import { GROWTH_AREAS, toCells } from "../components/growth/frame";
import { GrowthMap, GrowthMapSkeleton } from "../components/growth/GrowthMap";
import { PERSONAS, type Persona } from "./personas";
import { PortalNav } from "./PortalNav";
import { RecommendationCard } from "./RecommendationCard";
import { diagnosis, recommendations } from "./recommend/data";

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
          className={`h-7 rounded-full px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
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
      <PortalNav />

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[13px] text-caption">유형</span>
            <TypeSwitch value={personaId} onChange={setPersonaId} />
          </div>
          <div className="flex items-center gap-2">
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
        </div>

        {/* 목표 지향 히어로 (Coursera 'Master X to succeed as Y · Edit goal' 레이아웃 차용) */}
        <section className="pt-8">
          <p className="text-[15px] text-muted">안녕하세요, {persona.name}</p>
          <h1 className="mt-2 text-[23px] font-bold leading-[1.4] text-foreground md:text-[27px]">
            <span className="text-brand">{diagnosis.goalArea}</span> 역량을 키워{" "}
            <span className="underline decoration-hairline decoration-2 underline-offset-4">
              ‘{diagnosis.goalStage}’ 단계
            </span>
            에 도달하기
            {view !== "empty" && (
              <Link
                href="/portal/recommend"
                className="ml-2 inline-flex items-center gap-1 align-middle text-[15px] font-medium text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Pencil size={14} strokeWidth={2} aria-hidden />
                목표 수정
              </Link>
            )}
          </h1>
          {view !== "empty" && (
            <p className="mt-2 flex items-center gap-2 text-[15px] text-muted">
              내 역량 단계
              <span className="font-medium text-foreground">{persona.stageLabel}</span>
              <StageDots stage={persona.stage} />
            </p>
          )}
        </section>

        {view === "error" && (
          <div className="mt-6 rounded-md border border-border-subtle px-5 py-14 text-center">
            <p className="text-[16px] text-foreground">
              배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[15px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        )}

        {view === "empty" && (
          <div className="mt-8 rounded-md border border-dashed border-hairline px-5 py-14 text-center">
            <p className="text-[16px] text-foreground">아직 발급된 배지가 없어요.</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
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
                  <p className="text-[14px] text-muted">{s.label}</p>
                  <p className="mt-1.5 text-[25px] font-bold leading-none text-foreground tabular-nums">
                    {view === "loading" ? "–" : s.value}
                  </p>
                </div>
              ))}
            </div>

            {/* 가장 알맞은 추천 — Coursera Top recommendation 카드 */}
            <section className="mt-10">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[18px] font-bold text-foreground">다음 성장 추천</h2>
                <Link
                  href="/portal/recommend"
                  className="inline-flex items-center gap-0.5 rounded-sm text-[14px] font-medium text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  전체 보기
                  <ChevronRight size={16} strokeWidth={2} />
                </Link>
              </div>
              <div className="mt-4">
                {view === "loading" ? (
                  <div className="h-52 rounded-lg border border-border-subtle bg-surface" aria-hidden />
                ) : (
                  <RecommendationCard rec={recommendations[0]} />
                )}
              </div>
            </section>

            <section className="mt-10">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[18px] font-bold text-foreground">성장 지도</h2>
                <span className="text-[14px] text-muted">4단계 × 10개 영역</span>
              </div>
              <p className="mt-1 text-[14px] text-muted">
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
                  className="h-10 w-full rounded-sm border border-hairline bg-canvas pl-9 pr-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-disabled focus:border-brand focus:ring-2 focus:ring-brand"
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

            {/* 최근 획득 배지 — Coursera 코스 카드 레이아웃(썸네일 + 발급처 + 제목) */}
            <section className="mt-10">
              <h2 className="text-[18px] font-bold text-foreground">최근 획득 배지</h2>
              {view === "loading" ? (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-lg border border-border-subtle p-3">
                      <div className="aspect-[4/3] w-full rounded-md bg-surface" />
                      <div className="mt-3 h-3 w-24 rounded-sm bg-surface" />
                      <div className="mt-2 h-4 w-32 rounded-sm bg-surface" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {persona.recent.map((b) => (
                    <Link
                      key={b.id}
                      href="/portal/badge"
                      className="group flex flex-col rounded-lg border border-border-subtle p-3 transition-shadow duration-150 ease-in-out hover:shadow-[var(--shadow-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <span className="flex aspect-[4/3] w-full items-center justify-center rounded-md bg-brand text-on-brand">
                        <Award size={36} strokeWidth={1.5} />
                      </span>
                      <span className="mt-3 flex items-center gap-1 text-[13px] text-muted">
                        <BadgeCheck size={14} strokeWidth={2} className="shrink-0 text-brand" aria-hidden />
                        서울시교육청 · 공식 인증
                      </span>
                      <span className="mt-1 block text-[15px] font-medium leading-snug text-foreground line-clamp-2">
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
