"use client";

import { useState } from "react";
import { projects, projectsNote } from "../../data/hero";

export default function ProjectDescriptions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-10 flex flex-col items-center">
      {/* One button for all four descriptions, same pill shape as the navbar */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="project-descriptions"
        className="inline-flex items-center gap-4 rounded-full border border-white/20 bg-black/60 p-1.5 pl-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl transition-colors hover:border-white/40"
      >
        <span className="text-lg font-medium text-white">Description</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* Panel: opens below the button */}
      <div
        id="project-descriptions"
        aria-hidden={!open}
        className={`grid w-full transition-[grid-template-rows] duration-500 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c1c1c]/80 to-[#101010]/95 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:p-8">
            <div className="grid gap-8 md:grid-cols-2 md:gap-x-12">
              {projects.map((project) => (
                <div key={project.title}>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    {project.status && (
                      <span className="rounded-full border border-white/30 px-3 py-0.5 text-sm text-white">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-base text-white/70">{project.tagline}</p>
                  <p className="mt-3 text-base leading-7 text-white/90">{project.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-white/10 pt-6 text-base leading-7 text-white/90">
              {projectsNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}