import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

export const fieldClass =
  "mt-1 w-full rounded-lg border border-white/[0.06] bg-background-deep px-3 py-2 text-sm text-text placeholder:text-text-muted";

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-text">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const TextField = forwardRef<
  HTMLInputElement,
  {
    id: string;
    label: string;
    hint?: string;
    error?: string | null;
  } & InputHTMLAttributes<HTMLInputElement>
>(function TextField({ id, label, hint, error, ...props }, ref) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        ref={ref}
        className={fieldClass}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...props}
      />
    </Field>
  );
});

export const TextAreaField = forwardRef<
  HTMLTextAreaElement,
  {
    id: string;
    label: string;
    hint?: string;
    error?: string | null;
  } & TextareaHTMLAttributes<HTMLTextAreaElement>
>(function TextAreaField({ id, label, hint, error, ...props }, ref) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        ref={ref}
        className={`${fieldClass} min-h-24`}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...props}
      />
    </Field>
  );
});
