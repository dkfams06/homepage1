import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

/**
 * 폼 부품 — references/design-system.md "입력과 상태"
 * 몽타주 TextField 패턴: 라벨, 입력, 도움말 또는 오류 문구를 한 부품으로 묶는다.
 * 상태: 기본(line-strong) · 포커스(brand) · 오류(negative) · 비활성(bg-alt).
 */

type Size = "md" | "sm";

type FieldProps = {
  id: string;
  label: string;
  /** 선택 항목이면 라벨 뒤에 붙일 문구(예: "선택"). */
  optionalLabel?: string;
  help?: string;
  error?: string;
  /** sm은 좁은 가로 배치(하단 상담 바)용. 입력 높이는 같고 라벨만 작다. */
  size?: Size;
  className?: string;
};

const control =
  "w-full border bg-bg px-4 text-label1 text-ink transition-colors placeholder:text-ink-subtle focus:border-brand disabled:cursor-not-allowed disabled:bg-bg-alt disabled:text-ink-subtle";

function controlClass(error?: string) {
  return `${control} ${error ? "border-negative" : "border-line-strong"}`;
}

function describedBy(id: string, help?: string, error?: string) {
  return [error ? `${id}-error` : "", help ? `${id}-help` : ""].filter(Boolean).join(" ") || undefined;
}

function Field({ id, label, optionalLabel, help, error, size = "md", className = "", children }: FieldProps & { children: ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col ${size === "sm" ? "gap-1.5" : "gap-2"} ${className}`}>
      <label htmlFor={id} className={`${size === "sm" ? "truncate text-caption1" : "text-label2"} text-ink-muted`}>
        {label}
        {optionalLabel ? <span className="ml-1.5 text-ink-subtle">({optionalLabel})</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-caption1 text-negative">
          {error}
        </p>
      ) : null}
      {help ? (
        <p id={`${id}-help`} className="text-caption1 text-ink-muted">
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({
  id, label, optionalLabel, help, error, size, className, ...input
}: FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "size">) {
  return (
    <Field {...{ id, label, optionalLabel, help, error, size, className }}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={`${controlClass(error)} h-12`}
        {...input}
      />
    </Field>
  );
}

export function TextArea({
  id, label, optionalLabel, help, error, size, className, rows = 3, ...input
}: FieldProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <Field {...{ id, label, optionalLabel, help, error, size, className }}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={`${controlClass(error)} resize-none py-3`}
        {...input}
      />
    </Field>
  );
}

export function Select({
  id, label, optionalLabel, help, error, size, className, placeholder, options, ...select
}: FieldProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "size"> & {
  /** 아무것도 고르지 않은 상태의 첫 항목 문구. */
  placeholder?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Field {...{ id, label, optionalLabel, help, error, size, className }}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={`${controlClass(error)} h-12`}
        {...select}
      >
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** 체크박스와 설명 문구. 설명 안에 링크를 넣을 수 있다. */
export function Checkbox({
  children, size = "md", className = "", ...input
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & { children: ReactNode; size?: Size }) {
  return (
    <label className={`flex items-start gap-2.5 ${size === "sm" ? "text-caption1" : "text-label2"} text-ink-muted ${className}`}>
      <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand disabled:cursor-not-allowed" {...input} />
      <span>{children}</span>
    </label>
  );
}

/** 하나만 고르는 칩 묶음(라디오). 선택된 칩은 brand-tint로 표시한다. */
export function ChoiceChips({
  legend, name, options, defaultValue,
}: {
  legend: string;
  name: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-label2 text-ink-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="cursor-pointer border border-line-strong px-4 py-2.5 text-label2 transition-colors has-checked:border-brand has-checked:bg-brand-tint has-checked:text-brand-strong has-focus-visible:outline-2 has-focus-visible:outline-brand has-disabled:cursor-not-allowed has-disabled:bg-bg-alt has-disabled:text-ink-subtle"
          >
            <input type="radio" name={name} value={option} defaultChecked={option === defaultValue} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
