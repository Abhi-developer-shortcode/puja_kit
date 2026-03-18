export default function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-saffron/50 disabled:opacity-60 disabled:pointer-events-none'

  const sizeClasses =
    size === 'sm'
      ? 'px-3 py-2 text-sm'
      : size === 'lg'
        ? 'px-6 py-3 text-base'
        : 'px-5 py-2.5 text-sm sm:text-base'

  const variantClasses =
    variant === 'secondary'
      ? 'bg-white/80 text-maroon shadow-sm ring-1 ring-maroon/20 hover:-translate-y-0.5 hover:shadow-soft dark:bg-slate-900/40 dark:text-slate-100'
      : variant === 'ghost'
        ? 'bg-transparent text-maroon hover:bg-maroon/10 hover:-translate-y-0.5 dark:text-slate-100'
        : 'bg-saffron text-white shadow-soft hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(255,153,51,0.25)]'

  return (
    <button className={`${base} ${sizeClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  )
}

