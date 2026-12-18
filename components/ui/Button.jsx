export default function Button({
  children,
  className = "",
  href,
  variant = "primary",
  ...props
}) {
  const styles = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-primary-hover focus-visible:outline-brand-primary",
    secondary:
      "border border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
    light:
      "bg-brand-white text-brand-ink hover:bg-brand-soft-blue focus-visible:outline-brand-primary",
    soft:
      "bg-brand-soft-blue text-brand-ink hover:bg-brand-soft-navy focus-visible:outline-brand-primary",
    outline:
      "border border-brand-primary bg-transparent text-brand-ink hover:border-brand-primary-hover hover:text-brand-primary-hover focus-visible:outline-brand-primary",
  };

  const sharedClasses = `inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] transition-colors duration-200 active:translate-y-px ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a className={sharedClasses} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={sharedClasses} type="button" {...props}>
      {children}
    </button>
  );
}
