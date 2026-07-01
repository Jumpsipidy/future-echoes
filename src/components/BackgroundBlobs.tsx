export function BackgroundBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-32 -left-24 h-[42rem] w-[42rem] rounded-full opacity-40 animate-blob-float"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.7 0.25 265 / 0.7), transparent 60%)",
          filter: "blur(80px)",
          animationDelay: "0s",
        }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full opacity-35 animate-blob-float"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.7 0.28 305 / 0.75), transparent 60%)",
          filter: "blur(90px)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-1/3 h-[34rem] w-[34rem] rounded-full opacity-30 animate-blob-float"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.72 0.28 335 / 0.6), transparent 60%)",
          filter: "blur(100px)",
          animationDelay: "-14s",
        }}
      />
      <div className="absolute inset-0 bg-grid-faint opacity-[0.15]" />
    </div>
  );
}
