import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface RtxButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export function RtxButton({
  children,
  to,
  href,
  variant = "primary",
  className,
  onClick,
}: RtxButtonProps) {
  const base = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold tracking-tight transition-all duration-300 active:scale-[0.98]",
    variant === "primary"
      ? "bg-gradient-to-b from-[#45566A] to-[#263342] text-[#F8FAFC] border border-[rgba(220,232,245,0.28)] shadow-[0_8px_28px_-8px_rgba(17,25,35,0.85),inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-[rgba(220,232,245,0.5)] hover:from-[#52657C] hover:to-[#344457] hover:-translate-y-0.5"
      : "bg-white/[0.055] text-[#F8FAFC] border border-[rgba(220,232,245,0.14)] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-[rgba(220,232,245,0.35)] hover:bg-white/[0.09] hover:-translate-y-0.5",
    className,
  );

  const sweep = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
    />
  );

  if (to) {
    return (
      <Link to={to} className={base}>
        {sweep}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={base}>
        {sweep}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={base}>
      {sweep}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
