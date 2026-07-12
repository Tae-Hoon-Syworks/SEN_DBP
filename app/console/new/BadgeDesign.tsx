"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  AREAS,
  LEVELS,
  VALIDITY,
  EMPTY_FORM,
  type BadgeForm,
  type Template,
} from "./templates";
import { StartPicker } from "./StartPicker";
import { StandardMapping } from "./StandardMapping";

type Start =
  | { type: "template"; id: string }
  | { type: "scratch" }
  | null;

const controlBase =
  "h-10 w-full rounded-sm border bg-canvas px-3 text-[15px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand disabled:cursor-not-allowed disabled:bg-surface disabled:text-disabled";

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-[14px] font-medium text-foreground">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-[14px] text-error">{error}</p>}
    </div>
  );
}

export function BadgeDesign() {
  const router = useRouter();
  const [start, setStart] = useState<Start>(null);
  const [form, setForm] = useState<BadgeForm>(EMPTY_FORM);
  const [showError, setShowError] = useState(false);

  const active = start !== null;
  const nameError = showError && form.name.trim() === "";

  function pickTemplate(t: Template) {
    setStart({ type: "template", id: t.id });
    setForm(t.form);
    setShowError(false);
  }
  function pickScratch() {
    setStart({ type: "scratch" });
    setForm(EMPTY_FORM);
    setShowError(false);
  }
  function update<K extends keyof BadgeForm>(key: K, value: BadgeForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function goNext() {
    if (form.name.trim() === "") {
      setShowError(true);
      return;
    }
    router.push("/console/new/recipients");
  }

  return (
    <div className="pt-8">
      <StartPicker
        selectedTemplateId={start?.type === "template" ? start.id : undefined}
        isScratch={start?.type === "scratch"}
        onPickTemplate={pickTemplate}
        onPickScratch={pickScratch}
      />

      <section className="mt-8">
        <h2 className="text-[18px] font-bold text-foreground">배지 정보</h2>
        {!active && (
          <p className="mt-1 text-[14px] text-muted">
            먼저 시작 방식을 골라주세요. 템플릿을 고르면 정보가 자동으로 채워져요.
          </p>
        )}

        <fieldset
          disabled={!active}
          className={`mt-4 transition-opacity ${active ? "opacity-100" : "opacity-60"}`}
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <Field
              label="배지명"
              htmlFor="badge-name"
              error={nameError ? "배지명을 입력해 주세요." : undefined}
              className="md:col-span-2"
            >
              <input
                id="badge-name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="예: AI·디지털 기본과정 이수"
                className={`${controlBase} placeholder:text-disabled ${
                  nameError ? "border-error" : "border-hairline"
                }`}
              />
            </Field>

            <Field label="영역" htmlFor="badge-area">
              <select
                id="badge-area"
                value={form.area}
                onChange={(e) => update("area", e.target.value)}
                className={`${controlBase} border-hairline`}
              >
                {AREAS.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="단계" htmlFor="badge-level">
              <select
                id="badge-level"
                value={form.level}
                onChange={(e) => update("level", e.target.value)}
                className={`${controlBase} border-hairline`}
              >
                {LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="취득조건" htmlFor="badge-criteria" className="md:col-span-2">
              <input
                id="badge-criteria"
                type="text"
                value={form.criteria}
                onChange={(e) => update("criteria", e.target.value)}
                placeholder="예: 연수 15h 이수 + 성찰일지 제출"
                className={`${controlBase} border-hairline placeholder:text-disabled`}
              />
            </Field>

            <Field label="유효기간" htmlFor="badge-validity">
              <select
                id="badge-validity"
                value={form.validity}
                onChange={(e) => update("validity", e.target.value)}
                className={`${controlBase} border-hairline`}
              >
                {VALIDITY.map((v) => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="증거 요구" htmlFor="badge-evidence">
              <input
                id="badge-evidence"
                type="text"
                value={form.evidence}
                onChange={(e) => update("evidence", e.target.value)}
                placeholder="예: 이수증"
                className={`${controlBase} border-hairline placeholder:text-disabled`}
              />
            </Field>
          </div>

          <StandardMapping />
        </fieldset>
      </section>

      <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-6">
        <Link
          href="/console"
          className="inline-flex h-11 items-center rounded-sm border border-hairline bg-canvas px-5 text-[15px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          취소
        </Link>
        <button
          type="button"
          onClick={goNext}
          disabled={!active}
          className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[16px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-hairline disabled:text-disabled"
        >
          다음: 대상자 등록
          <ArrowRight size={18} strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
