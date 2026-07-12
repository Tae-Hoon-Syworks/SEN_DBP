import { Check, Sparkles } from "lucide-react";
import { GROWTH_AREAS, GROWTH_LEVELS, type CellVariant } from "./frame";

const gridCols = "grid grid-cols-[104px_repeat(4,1fr)] gap-2";

function Cell({
  variant,
  label,
  onClick,
}: {
  variant: CellVariant;
  label: string;
  onClick?: () => void;
}) {
  const styles =
    variant === "earned"
      ? "bg-brand border-brand text-on-brand"
      : variant === "target"
        ? "border-2 border-dashed border-brand bg-canvas text-brand"
        : "bg-surface border-border-subtle text-transparent";
  const icon =
    variant === "earned" ? (
      <Check size={14} strokeWidth={3} />
    ) : variant === "target" ? (
      <Sparkles size={14} strokeWidth={2} />
    ) : null;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`${label} 배지 보기`}
        className={`flex h-9 items-center justify-center rounded-sm border transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles}`}
      >
        {icon}
      </button>
    );
  }
  return (
    <div
      aria-label={label}
      className={`flex h-9 items-center justify-center rounded-sm border ${styles}`}
    >
      {icon}
    </div>
  );
}

/**
 * 성장 지도 그리드. cells[area][level] = earned | locked | target.
 * areas로 표시할 영역 인덱스를 좁힐 수 있다(검색·필터). onCellClick은 잠금이 아닌 칸에만 붙는다.
 */
export function GrowthMap({
  cells,
  areas,
  onCellClick,
  legend = true,
}: {
  cells: CellVariant[][];
  areas?: number[];
  onCellClick?: (area: number, level: number) => void;
  legend?: boolean;
}) {
  const rows = areas ?? GROWTH_AREAS.map((_, i) => i);

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[480px]">
          <div className={`${gridCols} mb-2`}>
            <div />
            {GROWTH_LEVELS.map((l) => (
              <div key={l} className="text-center text-[13px] font-medium text-muted">
                {l}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {rows.map((ai) => (
              <div key={ai} className={`${gridCols} items-center`}>
                <div className="truncate pr-1 text-[13px] text-foreground">
                  {GROWTH_AREAS[ai]}
                </div>
                {GROWTH_LEVELS.map((_, li) => {
                  const variant = cells[ai][li];
                  return (
                    <Cell
                      key={li}
                      variant={variant}
                      label={`${GROWTH_AREAS[ai]} ${GROWTH_LEVELS[li]}`}
                      onClick={
                        onCellClick && variant !== "locked"
                          ? () => onCellClick(ai, li)
                          : undefined
                      }
                    />
                  );
                })}
              </div>
            ))}
            {rows.length === 0 && (
              <p className="py-6 text-center text-[13px] text-muted">
                일치하는 영역이 없어요.
              </p>
            )}
          </div>
        </div>
      </div>

      {legend && (
        <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-brand text-on-brand">
              <Check size={11} strokeWidth={3} />
            </span>
            획득
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-sm border border-border-subtle bg-surface" />
            미획득
          </span>
        </div>
      )}
    </div>
  );
}

export function GrowthMapSkeleton() {
  return (
    <div className="overflow-x-auto" aria-hidden>
      <div className="min-w-[480px] space-y-2">
        {Array.from({ length: 6 }).map((_, r) => (
          <div key={r} className={gridCols}>
            <div className="h-9 rounded-sm bg-surface" />
            {Array.from({ length: 4 }).map((_, c) => (
              <div key={c} className="h-9 rounded-sm bg-surface" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
