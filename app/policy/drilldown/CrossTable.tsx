import { crossIssued, crossRates, crossTypes } from "./data";

// 자치구 × 대상 유형 교차표. 참여율 최저 유형(저조 셀)을 강조.
export function CrossTable() {
  const minRate = Math.min(...crossRates);
  const minIdx = crossRates.indexOf(minRate);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-[14px]">
          <thead>
            <tr>
              <th className="w-20" />
              {crossTypes.map((t, i) => (
                <th
                  key={t}
                  className={`px-3 py-2 text-right text-[13px] font-medium ${
                    i === minIdx ? "text-warning" : "text-muted"
                  }`}
                >
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border-subtle">
              <th scope="row" className="py-2.5 text-left text-[13px] font-normal text-muted">
                참여율
              </th>
              {crossRates.map((r, i) => (
                <td
                  key={i}
                  className={`px-3 py-2.5 text-right tabular-nums ${
                    i === minIdx ? "font-bold text-warning" : "text-foreground"
                  }`}
                >
                  {r}%
                </td>
              ))}
            </tr>
            <tr className="border-t border-border-subtle">
              <th scope="row" className="py-2.5 text-left text-[13px] font-normal text-muted">
                발급수
              </th>
              {crossIssued.map((n, i) => (
                <td key={i} className="px-3 py-2.5 text-right tabular-nums text-foreground">
                  {n.toLocaleString("ko-KR")}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[13px] text-muted">
        <span className="h-2 w-2 rounded-full bg-warning" aria-hidden />
        {crossTypes[minIdx]} 참여가 뚜렷하게 저조해요.
      </p>
    </div>
  );
}
