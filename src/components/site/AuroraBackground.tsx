export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#111923]"
    >
      {/* Deep slate-blue base atmospheric wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0b1118 0%, #1d2836 45%, #111923 100%)",
        }}
      />

      {/* Layer 1: Slow horizontal flowing steel-blue current */}
      <div className="aurora-ocean aurora-ocean-1" />

      {/* Layer 2: Organic diagonal slate-highlight current */}
      <div className="aurora-ocean aurora-ocean-2" />

      {/* Layer 3: Opposing silver-blue mist current */}
      <div className="aurora-ocean aurora-ocean-3" />

      {/* Layer 4: Subtle flowing atmospheric wave */}
      <div className="aurora-ocean aurora-ocean-4" />

      {/* Layer 5: Slowly morphing background illumination */}
      <div className="aurora-ocean aurora-ocean-5" />

      {/* Soft vignette to preserve crisp contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, transparent 32%, rgba(11, 17, 24, 0.72) 100%)",
        }}
      />
    </div>
  );
}
