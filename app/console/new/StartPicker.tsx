import { Award, PenLine } from "lucide-react";
import { TEMPLATES, areaLabel, levelLabel, type Template } from "./templates";

const cardBase =
  "flex rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const cardOn = "border-brand ring-1 ring-brand";
const cardOff = "border-border-subtle hover:bg-surface";

export function StartPicker({
  selectedTemplateId,
  isScratch,
  onPickTemplate,
  onPickScratch,
}: {
  selectedTemplateId?: string;
  isScratch: boolean;
  onPickTemplate: (template: Template) => void;
  onPickScratch: () => void;
}) {
  return (
    <section>
      <h2 className="text-[17px] font-bold text-foreground">
        어떻게 시작할까요?
      </h2>

      <div className="mt-4 flex items-center gap-2">
        <h3 className="text-[14px] font-medium text-foreground">템플릿에서 시작</h3>
        <span className="rounded-full bg-surface px-2 py-0.5 text-[12px] text-muted">
          추천
        </span>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {TEMPLATES.map((t) => {
          const selected = selectedTemplateId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onPickTemplate(t)}
              aria-pressed={selected}
              className={`${cardBase} flex-col items-start ${selected ? cardOn : cardOff}`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-surface text-foreground">
                <Award size={20} strokeWidth={1.75} />
              </span>
              <span className="mt-3 text-[14px] font-medium text-foreground">
                {t.label}
              </span>
              <span className="mt-0.5 text-[13px] text-muted">
                {areaLabel(t.form.area)} · {levelLabel(t.form.level)} 단계
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="mt-5 text-[14px] font-medium text-foreground">또는 처음부터</h3>
      <button
        type="button"
        onClick={onPickScratch}
        aria-pressed={isScratch}
        className={`${cardBase} mt-3 w-full items-center gap-3 ${isScratch ? cardOn : cardOff}`}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-foreground">
          <PenLine size={20} strokeWidth={1.75} />
        </span>
        <span>
          <span className="block text-[14px] font-medium text-foreground">
            처음부터 설계
          </span>
          <span className="block text-[13px] text-muted">
            빈 배지를 직접 만들어요
          </span>
        </span>
      </button>
    </section>
  );
}
