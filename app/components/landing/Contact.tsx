import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-black px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-xl">
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[1.05] tracking-[-0.04em] text-white">
            Tell us what you need built.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/75">
            Share a few details about the work you need done and we will reply by email.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}