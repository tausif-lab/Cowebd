import { company, contact } from "../../data/hero";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black px-5 py-14 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {/* Highlighted email */}
          <div>
            <p className="text-base text-white/70">Write to us</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-3 inline-block break-all rounded-full bg-white px-7 py-3.5 text-xl font-medium text-black transition-colors hover:bg-white/85 sm:text-2xl"
            >
              {contact.email}
            </a>
          </div>

          {/* Social accounts */}
          <ul className="flex flex-wrap gap-x-10 gap-y-6">
            {contact.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col"
                >
                  <span className="text-lg font-medium text-white underline-offset-4 group-hover:underline">
                    {social.label}
                  </span>
                  <span className="mt-0.5 text-base text-white/65">{social.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {company.name}. All rights reserved.
          </p>
          <a href="#home" className="w-fit text-white/80 transition-colors hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}