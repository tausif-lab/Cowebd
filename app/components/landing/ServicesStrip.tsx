import { services } from "../../data/hero";
import { delay } from "../../lib/delay";

export default function ServicesStrip() {
  return (
    <div
      className="enter relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8"
      style={delay(550)}
    >
      <p className="mb-3 text-sm text-white/45">What we do</p>
      <ul className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-3">
        {services.map((service) => (
          <li
            key={service}
            className="border-b border-white/10 py-4 pr-4 text-base text-white/75"
          >
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}
