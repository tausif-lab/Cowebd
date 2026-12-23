import Image from "next/image";
import { projects } from "../../data/hero";
import ProjectDescriptions from "./ProjectDescription";

const spanClass = { wide: "lg:col-span-7", narrow: "lg:col-span-5" } as const;
const orderClass = ["order-1", "order-2", "order-3", "order-4"];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-[#0a0a0a] px-5 py-20 sm:px-8 md:py-28"
    >
      {/* Faint grid, fading toward the edges */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(2.25rem,5.5vw,4.25rem)] font-light leading-[1.05] tracking-[-0.04em]">
            <span className="block text-white">Software that runs</span>
            <span className="block text-white/60">real businesses.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/75">
            Four client projects we have built. Open any of them from its card, or read
            about all four below.
          </p>
        </div>

        {/* Bento grid: wide + narrow on the first row, narrow + wide on the second */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:auto-rows-[clamp(18rem,30vw,24rem)] lg:grid-cols-12">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group relative aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-white/10 bg-gradient-to-b from-[#222222] to-[#0e0e0e] lg:aspect-auto ${spanClass[project.span]} ${orderClass[project.order - 1]}`}
            >
              {/* Screenshot fills the whole card, no padding */}
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
                className="object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                style={{ objectPosition: project.imagePosition }}
              />

              {/* Soft fade at the bottom keeps the button readable */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"
              />
              {/* Inner edge highlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[1.25rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_0_0_1px_rgba(255,255,255,0.06)]"
              />

              {/* Small link button, same pill shape as the navbar */}
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${project.link.type === "github" ? "view on GitHub" : "visit live site"}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/65 p-1 pl-4 text-sm font-medium text-white backdrop-blur-xl transition-colors hover:border-white/50 sm:bottom-4 sm:right-4"
              >
                {project.link.type === "github" ? "GitHub" : "Live site"}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </article>
          ))}
        </div>

        <ProjectDescriptions />
      </div>
    </section>
  );
}