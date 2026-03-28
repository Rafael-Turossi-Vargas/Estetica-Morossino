import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-[11px] text-[0.8rem] font-semibold tracking-[0.08em] transition-all duration-300 active:scale-[0.97]'

  if (variant === 'primary') {
    return (
      <a
        className={`${base} text-[#3a2c1e] hover:-translate-y-[2px] hover:shadow-[0_12px_32px_rgba(200,169,107,0.45)] ${className}`}
        style={{
          background: 'linear-gradient(120deg, #c8a96b 0%, #e8d49a 45%, #f5edda 65%, #d4b472 100%)',
          border: '1px solid rgba(200,169,107,0.4)',
        }}
        {...props}
      >
        {/* Shimmer sweep */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[650ms] ease-out group-hover:translate-x-full"
        />
        <span className="relative inline-flex items-center gap-[6px]">{children}</span>
      </a>
    )
  }

  return (
    <a
      className={`${base} border border-[#241c18]/45 bg-white/60 text-[var(--color-text-primary)] shadow-[0_2px_10px_rgba(36,28,24,0.08)] hover:-translate-y-[2px] hover:border-[#241c18]/70 hover:bg-white/90 hover:shadow-[0_6px_20px_rgba(36,28,24,0.13)] ${className}`}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#241c18]/5 to-transparent transition-transform duration-[650ms] ease-out group-hover:translate-x-full"
      />
      <span className="relative inline-flex items-center gap-[6px]">{children}</span>
    </a>
  )
}
