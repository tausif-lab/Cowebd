import Image from "next/image";
import { company, projects } from "../../data/hero";

export default function About() {
  return (
    <section id="about" className="relative w-full bg-[#0a0a0a] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="max-w-xl">
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[1.05] tracking-[-0.04em]">
            Your growth is our work.
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-8 text-white/60">
            <p>
              Your success is how we measure ours. At {company.name} we do not stop at
              delivering a website or an app. We build products that help your business
              reach more customers and run more smoothly.
            </p>
            <p>
              We work as one team with you: clear updates, honest timelines and shared
              goals. We have delivered {projects.length} client projects this way, and
              each one started with a conversation about what you want to achieve.
            </p>
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-medium text-black transition-colors hover:bg-white/85"
          >
            Start a project
          </a>
        </div>

        {/* Image card */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative aspect-square w-full max-w-[520px] overflow-hidden rounded-3xl border border-white/10 bg-black p-[6%]">
            <Image
              src="/images/flow.png"
              alt="You grow, we grow: a circular arrow showing growth shared between client and team"
              width={1092}
              height={1140}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}