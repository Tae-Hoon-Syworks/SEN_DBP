import { Check, Sparkles } from "lucide-react";
import {
  DENSITY_RAMP,
  densityIndex,
  GROWTH_AREAS,
  GROWTH_LEVELS,
  type CellVariant,
} from "./frame";

const gridCols = "grid grid-cols-[104px_repeat(4,1fr)] gap-2";

function VariantCell({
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
    <div aria-label={label} className={`flex h-9 items-center justify-center rounded-sm border ${styles}`}>
      {icon}
    </div>
  );
}

function DensityCell({ value, label }: { value: number; label: string }) {
  const idx = densityIndex(value);
  return (
    <div
      aria-label={`${label} 도달 ${Math.round(value * 100)}%`}
      className="flex h-9 items-center justify-center rounded-sm border border-border-subtle text-[11px] tabular-nums"
      style={{ backgroundColor: DENSITY_RAMP[idx], color: idx >= 3 ? "#ffffff" : "#333333" }}
    >
      {Math.round(value * 100)}
    </div>
  );
}

/**
 * 성장 지도 그리드. 두 모드:
 * - cells(변형): earned | locked | target — 개인 지도(S002·S004)
 * - density(집계): 0~1 도달 비율을 농도로 — 청 전체 지도(S013)
 * areas로 표시할 영역 인덱스를 좁힐 수 있다.
 */
export function GrowthMap({
  cells,
  density,
  areas,
  onCellClick,
  legend = true,
}: {
  cells?: CellVariant[][];
  density?: number[][];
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
              <div key={l} className="text-center text-[14px] font-medium text-muted">
                {l}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {rows.map((ai) => (
              <div key={ai} className={`${gridCols} items-center`}>
                <div className="truncate pr-1 text-[14px] text-foreground">{GROWTH_AREAS[ai]}</div>
                {GROWTH_LEVELS.map((_, li) => {
                  const label = `${GROWTH_AREAS[ai]} ${GROWTH_LEVELS[li]}`;
                  if (density) {
                    return <DensityCell key={li} value={density[ai][li]} label={label} />;
                  }
                  const variant = cells![ai][li];
                  return (
                    <VariantCell
                      key={li}
                      variant={variant}
                      label={label}
                      onClick={onCellClick && variant !== "locked" ? () => onCellClick(ai, li) : undefined}
                    />
                  );
                })}
              </div>
            ))}
            {rows.length === 0 && (
              <p className="py-6 text-center text-[14px] text-muted">일치하는 영역이 없어요.</p>
            )}
          </div>
        </div>
      </div>

      {legend && (
        <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-muted">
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
