"use client";

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-n8n/20 blur-[120px] animate-blob-move" />
      <div
        className="absolute right-0 top-1/3 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[120px] animate-blob-move"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-whats/15 blur-[130px] animate-blob-move"
        style={{ animationDelay: "-12s" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07070d]/30 to-[#07070d]" />
    </div>
  );
}
