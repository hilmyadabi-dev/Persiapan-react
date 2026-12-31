import { useState, useEffect } from "react";
import fotoWeb from "../assets/foto-web.png";

export default function Hero() {

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-76px)] bg-brand-primary text-brand-charcoal px-6 md:px-10 lg:px-16 pt-6 pb-10 flex flex-col justify-between overflow-hidden"
    >
      {/* 1. TEKS RAKSASA LATAR (HILMY di HP | HILMY ARSYAD di Desktop) */}
      <h1
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-6 md:top-[22%] inset-x-0 z-0 font-display uppercase text-center leading-[0.88] tracking-tight text-brand-charcoal text-[30vw] md:text-[13vw] whitespace-nowrap scale-y-125 origin-top"
      >
        {isMobile ? "HILMY" : "HILMY ARSYAD"}
      </h1>

      {/* 2. AREA FOTO PROFIL & TOMBOL BULAT 'SEE RESUME' */}
      <div className="relative z-10 mt-20 sm:mt-24 md:mt-0 w-full md:w-auto md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 flex justify-center">
        <img
          src={fotoWeb}
          alt="Hilmy Arsyad"
          className="h-[42vh] sm:h-[50vh] md:h-[56vh] lg:h-[78vh] w-auto max-w-[85vw] md:max-w-none object-contain pointer-events-none select-none"
        />

        {/* Tombol Bulat 'See Resume' */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex absolute bottom-6 right-2 md:bottom-[36%] md:-right-10 z-20 w-20 h-20 rounded-full bg-brand-orange text-brand-primary flex-col items-center justify-center text-center text-xs font-medium leading-tight transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-brand-orange/40 active:scale-95"
        >
          <span className="text-sm mb-0.5">↗</span>
          <span>
            See
            <br />
            Resume
          </span>
        </a>
      </div>

      {/* 3. KONTEN BAWAH KIRI & KANAN */}
      <div className="relative z-20 mt-8 md:mt-auto flex flex-col md:flex-row justify-between items-start    md:items-end gap-8">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight md:max-w-2xs lg:max-w-xs">
          Innovate Your Idea Into The Reality
        </h2>

        <div className="max-w-xs md:max-w-50 lg:max-w-xs space-y-4 lg:space-y-5">
          <p className="text-xs xl:text-sm text-brand-charcoal/80 leading-relaxed">
            Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
            Industry. Lorem Ipsum Has Been The Industry&apos;s Standard Dummy Text
            Ever Since 1966.
          </p>

          <div className="flex gap-8 lg:gap-10">
            <div>
              <p className="text-3xl md:text-2xl lg:text-4xl font-bold tracking-tight">50+</p>
              <p className="text-xs text-brand-charcoal/70 mt-1">Projects Done</p>
            </div>
            <div>
              <p className="text-3xl md:text-2xl lg:text-4xl font-bold tracking-tight">50+</p>
              <p className="text-xs text-brand-charcoal/70 mt-1">Projects Done</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
