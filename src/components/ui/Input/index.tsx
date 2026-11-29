import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Text label associated with the input. */
  label?: string;
  /** Supporting text displayed below the input. */
  helperText?: string;
  /** Error message displayed below the input. Also applies error styling. */
  error?: string;
  /** Optional content displayed inside the input before its value. */
  leftIcon?: ReactNode;
  /** Optional content displayed inside the input after its value. */
  rightIcon?: ReactNode;
}

/** A reusable, accessible text input with optional label, icons, and feedback. */
const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className = '',
    label,
    helperText,
    error,
    leftIcon,
    rightIcon,
    id,
    disabled = false,
    ...props
  },
  ref,
) {
  const inputId = id ?? props.name;
  const feedbackId = inputId ? `${inputId}-feedback` : undefined;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-[#0B1B4D]"
        >
          {label}
        </label>
      )}
      <div
        className={[
          'flex min-h-11 w-full items-center gap-2 rounded-lg border bg-white px-3 transition-colors',
          'focus-within:border-[#164ADE] focus-within:ring-2 focus-within:ring-[#164ADE]/20',
          error ? 'border-red-600' : 'border-slate-300',
          disabled ? 'cursor-not-allowed bg-slate-100 opacity-60' : '',
        ].filter(Boolean).join(' ')}
      >
        {leftIcon && <span aria-hidden="true" className="shrink-0 text-slate-500">{leftIcon}</span>}
        <input
          {...props}
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={feedbackId ?? props['aria-describedby']}
          className={[
            'min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none',
            'placeholder:text-slate-400 disabled:cursor-not-allowed',
            className,
          ].filter(Boolean).join(' ')}
        />
        {rightIcon && <span aria-hidden="true" className="shrink-0 text-slate-500">{rightIcon}</span>}
      </div>
      {(error || helperText) && (
        <p
          id={feedbackId}
          className={`mt-1.5 text-sm ${error ? 'text-red-600' : 'text-slate-500'}`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
