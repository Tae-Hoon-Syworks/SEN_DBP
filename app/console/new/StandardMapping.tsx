import { BadgeCheck } from "lucide-react";

// 배지 정보가 어떤 표준 크리덴셜 필드로 저장되는지 보여주는 신뢰 표시. 격식 톤.
const mappings: { source: string; field: string }[] = [
  { source: "발행기관", field: "issuer" },
  { source: "배지명", field: "name" },
  { source: "영역 · 단계", field: "achievement" },
  { source: "취득조건", field: "criteria" },
];

export function StandardMapping() {
  return (
    <div className="mt-6 rounded-md border border-border-subtle bg-surface-dim p-4">
      <div className="flex items-center gap-2">
        <BadgeCheck size={18} strokeWidth={2} className="shrink-0 text-brand" aria-hidden />
        <p className="text-[15px] font-medium text-foreground">
          Open Badges 3.0 / W3C VC 표준 필드로 매핑됩니다
        </p>
      </div>
      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
        입력한 정보는 아래 표준 크리덴셜 필드로 저장되어, 어디서나 진위를 검증할 수 있습니다.
      </p>
      <dl className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
        {mappings.map((m) => (
          <div
            key={m.field}
            className="flex items-center justify-between border-t border-border-subtle pt-2 text-[14px]"
          >
            <dt className="text-muted">{m.source}</dt>
            <dd className="font-mono text-foreground">{m.field}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
