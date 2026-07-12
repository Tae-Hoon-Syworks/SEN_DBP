import { districts, HEAT_RAMP, heatIndex } from "../data";

// 자치구별 참여율 히트맵 — 5단계 블루 램프 + 수치 병기(색상만 의존 안 함). 셀 클릭 시 드릴다운.
export function DistrictHeatmap({ onSelect }: { onSelect?: (name: string) => void }) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5">
        {districts.map((d) => {
          const idx = heatIndex(d.rate);
          const bg = HEAT_RAMP[idx];
          const light = idx >= 3;
          const content = (
            <>
              <span className="text-[13px] font-medium leading-tight">{d.name}</span>
              <span className="text-[12px] tabular-nums opacity-90">{d.rate}%</span>
            </>
          );
          const style = { backgroundColor: bg, color: light ? "#ffffff" : "#333333" };
          const cls =
            "flex aspect-square flex-col items-center justify-center rounded-sm border border-border-subtle";
          return onSelect ? (
            <button
              key={d.name}
              type="button"
              onClick={() => onSelect(d.name)}
              style={style}
              className={`${cls} transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand`}
              aria-label={`${d.name} 참여율 ${d.rate}%`}
            >
              {content}
            </button>
          ) : (
            <div key={d.name} style={style} className={cls} aria-label={`${d.name} 참여율 ${d.rate}%`}>
              {content}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[13px] text-muted">
        <span>낮음</span>
        <div className="flex gap-0.5">
          {HEAT_RAMP.map((c) => (
            <span key={c} className="h-3 w-5 rounded-sm" style={{ backgroundColor: c }} />
          ))}
        </div>
        <span>높음</span>
      </div>
    </div>
  );
}
