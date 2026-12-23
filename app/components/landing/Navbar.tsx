"use client";

import { useEffect, useState } from "react";
import { company, navLinks } from "../../data/hero";
import { delay } from "../../lib/delay";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navLinks[0].href);

  // Highlight the link of the section that is in the middle of the screen
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6">
      <div
        className="enter pointer-events-auto relative w-full max-w-[22rem] md:w-auto md:max-w-none"
        style={delay(0)}
      >
        {/* Floating pill */}
        <div className="flex items-center justify-between gap-1 rounded-full border border-white/20 bg-black/60 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl md:justify-start">
          <a href="#home" aria-label={`${company.name} home`} className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-semibold">
              {company.name[0]}
            </span>
            <span className="text-lg font-semibold tracking-tight md:hidden">{company.name}</span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1 px-2 lg:gap-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className={`block whitespace-nowrap rounded-full px-4 py-2.5 text-base font-medium transition-colors lg:px-5 lg:text-lg ${
                      active === link.href
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-white px-6 py-3 text-base font-medium text-black transition-colors hover:bg-white/85 md:inline-block lg:text-lg"
          >
            Start a project
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 md:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-white/15 bg-black/85 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl md:hidden">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActive(link.href);
                      setOpen(false);
                    }}
                    className={`block rounded-2xl px-4 py-3 text-lg font-medium ${
                      active === link.href ? "bg-white/10 text-white" : "text-white/70"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-white py-3.5 text-center text-base font-medium text-black"
                >
                  Start a project
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
