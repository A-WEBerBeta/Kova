export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-4 text-sm font-semibold uppercase tracking-wide transition-all duration-300";

  const variants = {
    primary:
      "bg-stone-950 text-white hover:-translate-y-0.5 hover:bg-[#7A1F2A] hover:shadow-lg",
    secondary:
      "border border-stone-300 text-stone-900 hover:-translate-y-0.5 hover:border-[#7A1F2A] hover:text-[#7A1F2A] hover:shadow-md",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
