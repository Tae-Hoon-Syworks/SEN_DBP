import { areaDist } from "../data";

// 영역별 참여율 — 가로 바. 행 클릭 시 드릴다운.
export function AreaBars({ onSelect }: { onSelect?: (area: string) => void }) {
  const max = Math.max(...areaDist.map((a) => a.value));

  return (
    <ul className="space-y-2.5">
      {areaDist.map((a) => {
        const row = (
          <>
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] text-foreground">{a.area}</span>
              <span className="text-[14px] tabular-nums text-muted">{a.value}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${(a.value / max) * 100}%` }}
              />
            </div>
          </>
        );
        return (
          <li key={a.area}>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(a.area)}
                className="w-full rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {row}
              </button>
            ) : (
              row
            )}
          </li>
        );
      })}
    </ul>
  );
}
