const MONTHS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

// 월별 발급 추이 — 경량 인라인 SVG 라인.
export function TrendChart({ data }: { data: number[] }) {
  const w = 320;
  const h = 120;
  const pad = 10;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - 2 * pad);
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - 2 * pad);
    return [x, y] as const;
  });
  const line = pts.map((p) => p.join(",")).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="월별 발급 추이 상승 그래프">
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="var(--color-border-subtle)" strokeWidth="1" />
        <polyline points={line} fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill="var(--color-brand)" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-1 text-[11px] text-caption">
        {MONTHS.filter((_, i) => i % 2 === 0).map((m) => (
          <span key={m}>{m}월</span>
        ))}
      </div>
    </div>
  );
}
