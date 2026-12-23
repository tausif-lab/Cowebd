export default function Folder() {
  return (
    <div
  className="animate-fade-up relative aspect-[580/430] w-full max-w-[580px]"
  style={{ "--delay": "250ms" } as React.CSSProperties}
>
      {/* Back folder body */}
      {/* <div className="absolute inset-x-0 bottom-0 top-[11%] rounded-2xl border border-white/30 bg-[#161616]" />
      {/* Back folder tab (right) }
      <div className="absolute right-0 top-0 h-[14%] w-[28%] rounded-t-2xl border border-b-0 border-white/30 bg-[#161616]" /> */}
      {/* Front folder tab (left) */}
      <div className="absolute left-[1%] top-[22%] h-[10%] w-[50%] rounded-t-2xl bg-[#242424] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]" />
      {/* Front folder body */}
      <div className="absolute inset-x-[1%] bottom-0 top-[30%] overflow-hidden rounded-b-md rounded-tr-2xl bg-gradient-to-b from-[#262626] to-[#161616] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_-6px_14px_rgba(0,0,0,0.45)]">
        {/* very soft top-left light */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.07),transparent_60%)]" />
        <div className="relative px-[6%] pt-[7%]">
          {/* keep your existing <p> and <h1> here */}
        </div>
        {/* keep your existing 2026 <span> here */}
      </div>

      {/* Icons on back folder */}
      <span className="absolute left-[5%] top-[17%] text-xs text-white/50 sm:text-sm">
        ↘
      </span>
      <svg
        className="absolute right-[3%] top-[3%] h-3 w-3 text-white/70 sm:h-4 sm:w-4"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12 3 22 21H2L12 3Z" />
      </svg>

      {/* Front folder tab (left) */}
      <div className="absolute left-[1%] top-[22%] h-[10%] w-[50%] rounded-t-2xl border border-b-0 border-white/10 bg-[#1e1e1e]" />
      {/* Front folder body */}
      <div className="absolute inset-x-[1%] bottom-0 top-[30%] rounded-b-md rounded-tr-2xl bg-[#1e1e1e]">
        <div className="px-[6%] pt-[7%]">
          <p className="text-[11px] text-white/70 sm:text-sm md:text-[15px]">
            Art Director <span className="mx-1 text-white/40">|</span> Brand
            Designer <span className="mx-1 text-white/40">|</span> Illustrator
          </p>
          <h1 className="mt-1 text-[clamp(2.75rem,13vw,5.5rem)] font-semibold leading-none tracking-tight text-[#dcdcdc]">
            Portfolio
          </h1>
        </div>
        <span className="absolute bottom-[6%] right-[5%] text-[10px] text-white/50 sm:text-xs">
          2026
        </span>
      </div>
    </div>
  );
}
