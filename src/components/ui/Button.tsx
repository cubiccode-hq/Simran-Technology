import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cva, type VariantProps } from 'class-variance-authority'
import { useMagnetic } from '@/hooks/useMagnetic'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  [
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden',
    'font-medium whitespace-nowrap select-none',
    'rounded-full',
    'transition-[color,background-color,border-color,box-shadow,transform] duration-(--duration-hover) ease-(--ease-out-quart)',
    'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600',
    'disabled:pointer-events-none disabled:opacity-45 disabled:saturate-50',
  ].join(' '),
  {
    variants: {
      variant: {
        /* Amber pill — the manual's contact badge. The primary action. */
        primary: 'bg-brand-500 text-ink-950 elev-glow hover:bg-brand-400 active:bg-brand-600',
        /* Blue solid — the manual's header band. */
        secondary: 'bg-azure-600 text-white elev-glow-blue hover:bg-azure-500 active:bg-azure-700',
        /* Hairline pill for secondary paths. */
        outline:
          'border border-ink-950/14 bg-white/70 text-ink-900 hover:border-azure-600/55 hover:bg-azure-50 hover:text-azure-700 active:bg-azure-100',
        ghost: 'text-ink-600 hover:bg-ink-950/[0.05] hover:text-ink-950 active:bg-ink-950/[0.09]',
        onDark:
          'border border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 active:bg-white/28',
      },
      size: {
        sm: 'h-10 px-4 text-sm',
        md: 'h-12 px-6 text-[0.9375rem]',
        lg: 'h-14 px-8 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode
  /** Pointer-attraction effect (desktop, fine pointer only). */
  magnetic?: boolean
  icon?: ReactNode
  /** Render the icon before the label instead of after. */
  iconLeading?: boolean
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    children,
    magnetic = false,
    icon,
    iconLeading = false,
    loading = false,
    disabled,
    ...props
  },
  forwardedRef,
) {
  const reduce = !!useReducedMotion()
  const { ref: magRef, x, y } = useMagnetic<HTMLButtonElement>(magnetic ? 0.3 : 0)

  const glyph = loading ? (
    <span
      className="size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
  ) : (
    icon
  )

  return (
    <motion.button
      ref={(node: HTMLButtonElement | null) => {
        magRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      className={cn(buttonVariants({ variant, size }), className)}
      style={magnetic && !reduce ? { x, y } : undefined}
      whileHover={reduce || disabled || loading ? undefined : { scale: 1.03 }}
      whileTap={reduce || disabled || loading ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...(props as object)}
    >
      {/* Sheen sweep on hover */}
      {!reduce && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {iconLeading && glyph}
        {children}
        {!iconLeading && glyph}
      </span>
    </motion.button>
  )
})

export { buttonVariants }
