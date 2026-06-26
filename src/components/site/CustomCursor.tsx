import { useEffect, useState } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    setEnabled(true);
    let frame = 0;

    const move = (e: MouseEvent) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor='hover']"));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      >
        <div
          className="h-3 w-3 rounded-full bg-white transition-transform duration-150"
          style={{ transform: `scale(${hover ? 2.1 : 1})` }}
        />
      </div>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2"
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      >
        <div
          className="h-9 w-9 rounded-full border transition-all duration-150"
          style={{
            borderColor: "oklch(0.88 0.10 90 / 0.4)",
            transform: `scale(${hover ? 0.45 : 1})`,
            opacity: hover ? 0.6 : 0.4,
          }}
        />
      </div>
    </>
  );
}
