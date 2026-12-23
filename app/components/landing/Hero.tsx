import ProjectFolder from "./ProjectFolder";
import ServicesStrip from "./ServicesStrip";
import { company, projects } from "../../data/hero";
import { delay } from "../../lib/delay";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0a0a0a] pt-24 md:pt-28"
    >
      {/* Grid background, fading out toward the edges */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:py-6">
        {/* Text */}
        <div className="enter max-w-xl" style={delay(120)}>
          <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.04] tracking-tight">
            Websites, apps and brands, designed and built by one team.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
            {company.name} is an IT services studio. We take your project from
            first sketch to launch, and we have delivered {projects.length} for
            clients so far.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3.5 text-base font-medium text-black transition-colors hover:bg-white/85"
            >
              View our work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              Start a project
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="flex justify-center lg:justify-end">
          <ProjectFolder />
        </div>
      </div>

      <ServicesStrip />
    </section>
  );
}
