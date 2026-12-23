import type { CSSProperties } from "react";
import { projects } from "../../data/hero";
import { delay } from "../../lib/delay";

// A portfolio folder with the client projects tucked inside.
// Hover the folder and the project cards lift out of it.
export default function ProjectFolder() {
  return (
    <div
      className="enter group relative aspect-[5/4] w-full max-w-[560px]"
      style={delay(250)}
      role="img"
      aria-label={`Portfolio folder holding ${projects.length} client projects`}
    >
      {/* Back panel and tab */}
      <div className="absolute inset-x-0 bottom-0 top-[6%] rounded-2xl bg-gradient-to-b from-[#232323] to-[#111111] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_0_0_1px_rgba(255,255,255,0.12),0_24px_40px_-12px_rgba(0,0,0,0.8)]" />
      <div className="absolute right-0 top-0 h-[9%] w-[30%] rounded-t-2xl bg-[#232323] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_1px_0_0_rgba(255,255,255,0.12),inset_-1px_0_0_rgba(255,255,255,0.12)]" />

      {/* Project cards: each shows a strip, the next one covers the rest */}
      {projects.map((project, i) => (
        <div
          key={project.title}
          className="absolute inset-x-[5%] h-[48%] rounded-xl bg-gradient-to-b from-[#303030] to-[#1f1f1f] px-[4%] pt-[1.8%] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_-4px_10px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover:translate-y-[var(--lift)]"
          style={
            {
              top: `${14 + i * 9}%`,
              zIndex: 10 + i,
              "--lift": `${-(projects.length - i) * 5}px`,
            } as CSSProperties
          }
        >
          <div className="flex items-center justify-between gap-3 text-[10px] sm:text-xs md:text-sm">
            <span className="truncate font-medium text-white/90">{project.title}</span>
            <span className="shrink-0 text-white/45">{project.category}</span>
          </div>
        </div>
      ))}

      {/* Front panel */}
      <div className="absolute inset-x-0 bottom-0 top-[52%] z-30 overflow-hidden rounded-2xl bg-gradient-to-b from-[#272727] to-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_0_0_1px_rgba(255,255,255,0.06),0_-8px_18px_rgba(0,0,0,0.45)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-between p-[5%]">
          <p className="text-[11px] text-white/60 sm:text-sm">
            Selected client work
          </p>
          <div className="flex items-end justify-between">
           <p className="text-[clamp(2.25rem,9vw,4.5rem)] font-light leading-none tracking-[-0.04em] text-[#e0e0e0]">
              Portfolio
            </p>
            <span className="text-[11px] text-white/50 sm:text-sm">2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}