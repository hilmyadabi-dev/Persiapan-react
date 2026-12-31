import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative bg-brand-primary px-6 md:px-12 py-5">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-sans text-2xl font-bold tracking-tight text-brand-charcoal">
          HilmyDev.
        </h1>

        <nav className="hidden md:flex flex-row items-center gap-8">
          <a
            href="#about"
            className="font-sans font-semibold text-base text-brand-charcoal transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            About
          </a>
          <a
            href="#projects"
            className="font-sans font-semibold text-base text-brand-charcoal transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="font-sans font-semibold text-base text-brand-charcoal transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            Experience
          </a>
        </nav>

        <a
          href="#contact"
          className="hidden md:flex items-center justify-center px-6 py-2 rounded-full bg-brand-orange text-brand-primary font-sans text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-orange/40 active:scale-95"
        >
          Connect
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 text-brand-charcoal focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 pb-2">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="font-sans font-semibold text-base text-brand-charcoal"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="font-sans font-semibold text-base text-brand-charcoal"
          >
            Projects
          </a>
          <a
            href="#experience"
            onClick={() => setIsOpen(false)}
            className="font-sans font-semibold text-base text-brand-charcoal"
          >
            Experience
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center w-fit px-6 py-2 rounded-full bg-brand-orange text-brand-primary font-sans text-base font-semibold"
          >
            Connect
          </a>
        </div>
      )}
    </header>
  );
}
