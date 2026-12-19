import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { RtxButton } from "@/components/site/RtxButton";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[#111923]/78 backdrop-blur-md border-b border-[rgba(220,232,245,0.12)]"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Geometric MZ Monogram + Wordmark */}
        <Link
          to="/"
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5DCE5]/50"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 shrink-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mzMono" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="55%" stopColor="#D5DCE5" />
                <stop offset="100%" stopColor="#8298B2" />
              </linearGradient>
            </defs>
            <rect
              x="1.5"
              y="1.5"
              width="33"
              height="33"
              rx="6"
              fill="rgba(38, 51, 66, 0.55)"
              stroke="rgba(220, 232, 245, 0.24)"
              strokeWidth="1.2"
            />
            <path
              d="M8.5 25V11L14.5 19.5L20.5 11V25"
              fill="none"
              stroke="url(#mzMono)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 12.5H28.5L21 23.5H28.5"
              fill="none"
              stroke="#D5DCE5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="leading-none">
            <span className="block font-display text-sm font-semibold tracking-wide text-[#F8FAFC] group-hover:text-[#D5DCE5] transition-colors">
              Muhammad Zeeshan
            </span>
            <span className="hidden sm:block mt-1 text-[10px] uppercase tracking-[0.24em] text-[#8298B2]">
              Product Designer · Engineer
            </span>
          </div>
        </Link>

        {/* Center: Minimalist Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "relative py-1 text-xs uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:text-[#F8FAFC]",
                  active ? "text-[#F8FAFC] font-medium" : "text-[#B0BBC9] hover:text-[#F8FAFC]",
                )}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D5DCE5]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Let's Connect CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <RtxButton to="/contact" variant="secondary" className="hidden md:inline-flex px-4 py-2 text-xs">
            Let&apos;s Connect
          </RtxButton>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#F8FAFC] hover:text-[#D5DCE5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5DCE5]/50"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#111923]/95 backdrop-blur-lg border-b border-[rgba(220,232,245,0.14)]"
          >
            <nav className="px-4 py-5 flex flex-col gap-2" aria-label="Mobile">
              {links.map((l) => {
                const active = pathname === l.to;
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={cn(
                      "px-3 py-2.5 text-sm tracking-wide transition-colors",
                      active
                        ? "text-[#F8FAFC] font-medium border-l-2 border-[#D5DCE5] bg-white/[0.04]"
                        : "text-[#B0BBC9] hover:text-[#F8FAFC]",
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[rgba(220,232,245,0.12)]">
                <RtxButton to="/contact" variant="primary" className="w-full justify-center">
                  Let&apos;s Connect
                </RtxButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
