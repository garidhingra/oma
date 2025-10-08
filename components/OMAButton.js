"use client";

export default function OMAButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) {
  const base =
    "w-full rounded-lg py-2 font-medium text-sm transition-all active:scale-[0.98] shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--oma-sage)] focus:ring-offset-2";

  const styles = {
    primary: "bg-[var(--oma-sage)] text-[var(--oma-cream)] hover:bg-opacity-90",
    secondary:
      "border border-[var(--oma-sage)] text-[var(--oma-sage)] bg-transparent hover:bg-[var(--oma-sage)] hover:text-[var(--oma-cream)]",
    subtle: "text-[var(--oma-sage)] hover:underline",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
}
