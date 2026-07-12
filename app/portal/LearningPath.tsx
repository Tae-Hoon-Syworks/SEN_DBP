import { Award, Check } from "lucide-react";
import type { PathStep } from "./recommend/data";

/**
 * 연수 학습 경로 — Coursera의 'Course 1 of 5' 연결 썸네일 캐러셀 레이아웃을 차용.
 * 썸네일은 SEN 사각 마크(획득=SEN Blue, 지금 추천=파선 강조, 다음=중립)로,
 * 연결선·캡션으로 순서를 보여준다. 색은 SEN Blue 단일 액센트 유지.
 */
export function LearningPath({ steps }: { steps: PathStep[] }) {
  return (
    <ol className="flex gap-0 overflow-x-auto pb-1">
      {steps.map((s, i) => {
        const first = i === 0;
        const last = i === steps.length - 1;
        const done = s.kind === "done";
        const current = s.kind === "current";
        return (
          <li key={i} className="flex min-w-[128px] shrink-0 flex-col">
            <div className="flex items-center">
              <span className={`h-px flex-1 ${first ? "opacity-0" : "bg-hairline"}`} aria-hidden />
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-md ${
                  done
                    ? "bg-brand text-on-brand"
                    : current
                      ? "border-2 border-dashed border-brand bg-canvas text-brand"
                      : "border border-border-subtle bg-surface text-caption"
                }`}
                aria-hidden
              >
                {done ? <Check size={22} strokeWidth={2.5} /> : <Award size={22} strokeWidth={1.75} />}
              </span>
              <span className={`h-px flex-1 ${last ? "opacity-0" : "bg-hairline"}`} aria-hidden />
            </div>
            <p className="mt-2 px-1 text-center text-[13px] leading-snug text-caption">
              <span className="block text-muted">
                {i + 1}/{steps.length} 단계
                {current && <span className="ml-1 font-medium text-brand">· 지금</span>}
              </span>
              <span
                className={`mt-0.5 block line-clamp-2 ${
                  current ? "font-medium text-foreground" : "text-muted"
                }`}
              >
                {s.label}
              </span>
            </p>
          </li>
        );
      })}
    </ol>
  );
}
