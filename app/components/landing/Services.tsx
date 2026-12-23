import type { CSSProperties } from "react";
import { serviceCards } from "../../data/hero";

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-[#0a0a0a] px-5 pb-24 pt-20 sm:px-8 md:pb-32 md:pt-28"
      // --h is the size of the big "Services" word; the cards overlap its lower part
      style={{ "--h": "clamp(3.5rem, 17vw, 14rem)" } as CSSProperties}
    >
      <div className="mx-auto w-full max-w-7xl">
        <h2
          className="relative z-0 text-center font-semibold leading-[0.85] tracking-[-0.05em] text-white"
          style={{ fontSize: "var(--h)" }}
        >
          Services
        </h2>

        <div
          className="relative z-10 mx-auto grid max-w-2xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-3 lg:grid-rows-[auto_1fr_auto] lg:gap-y-0"
          style={{ marginTop: "calc(var(--h) * -0.3)" }}
        >
          {serviceCards.map((card) => (
            <article
              key={card.title}
              className="grid grid-rows-[auto_1fr_auto] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c1c1c]/80 to-[#101010]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl lg:row-span-3 lg:grid-rows-subgrid"
            >
              {/* Header: top padding keeps the text clear of the blurred heading behind */}
              <div
                className="px-7 pb-8"
                style={{ paddingTop: "calc(var(--h) * 0.2 + 1.75rem)" }}
              >
                <p className="text-base text-white/80">{card.label}</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                  {card.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-white/80">{card.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-4 border-t border-white/10 px-7 py-8">
                {card.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-base text-white/90">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <div className="px-7 pb-7">
                <a
                  href="#contact"
                  className="flex w-full items-center justify-center rounded-full border border-white/30 bg-black py-3.5 text-base font-medium text-white transition-colors hover:bg-white hover:text-black"
                >
                  Start a project
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}