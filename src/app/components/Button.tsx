interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded font-medium transition-colors duration-[var(--duration-base)] ease-[var(--ease-in-out)] inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-deep-teal)]";

  // One accent color only: deep teal. "accent" is kept as an alias of primary
  // so older pages keep working.
  const variantStyles = {
    primary: "bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)]",
    secondary: "bg-transparent border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] hover:bg-[var(--color-primary-tint)]",
    accent: "bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)]"
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
