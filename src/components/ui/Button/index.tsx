import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment for the button. */
  variant?: ButtonVariant;
  /** Button height and horizontal spacing. */
  size?: ButtonSize;
  /** Stretch the button to the width of its container. */
  fullWidth?: boolean;
  /** Show a spinner and prevent interaction while an action is in progress. */
  loading?: boolean;
  /** Optional content placed before the button label. */
  leftIcon?: ReactNode;
  /** Optional content placed after the button label. */
  rightIcon?: ReactNode;

}


const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-[#164ADE] text-white text-xs ',
  secondary: 'bg-[#D0DBF8] text-black text-xs font-normal ',
  outline: 'border border-black bg-white text-[#164ADE]',
  ghost: 'bg-[#0B1B4D] text-white ',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 gap-2 rounded-md px-3 text-sm',
  md: 'min-h-10 gap-2 rounded-3xl px-4 text-sm',
  lg: 'min-h-12 gap-2.5 rounded-lg px-6 text-base',
  icon: 'size-10 rounded-lg p-0',
};

/** A reusable, accessible button with consistent variants and sizing. */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className = '',
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    type = 'button',
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center font-semibold transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      ) : leftIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {leftIcon}
        </span>
      ) : null}
      {children}
      {!loading && rightIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
