export default function Button({ children, href, className = '', ...props }) {
  const classes =
    `inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] fill-[var(--color-text)] px-[24px] py-[14px] font-[family-name:var(--font-button)] text-[18px] leading-[1em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:fill-[var(--color-black)] hover:text-[var(--color-black)] ${className}`.trim()

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
