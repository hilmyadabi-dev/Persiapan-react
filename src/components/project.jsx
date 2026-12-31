import { useState } from "react";
import portfolioData from "../data/portfolioData.json";

export default function Projects() {
  const [activeTab, setActiveTab] = useState("projects"); // 'projects' | 'experiences'
  const [activeIndex, setActiveIndex] = useState(0);

  // Ambil daftar item sesuai tab yang aktif dari JSON
  const currentList = portfolioData[activeTab] || [];
  const activeItem = currentList[activeIndex] || currentList[0];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveIndex(0); // Reset ke item pertama saat ganti tab
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? currentList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === currentList.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-brand-ivory text-brand-charcoal px-6 md:px-16 py-14 flex flex-col justify-between overflow-hidden scroll-mt-16"
    >
      {/* 1. HEADER KIRI & KANAN (Tab Switcher) */}
      <div className="relative z-30 flex justify-between items-start">
        <button
          onClick={() => handleTabChange("projects")}
          className={`text-left transition-opacity cursor-pointer ${
            activeTab === "projects" ? "opacity-100" : "opacity-40 hover:opacity-75"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Project</h2>
          <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal/70 mt-1">
            EXPLORE WORKS
          </p>
        </button>

        <button
          onClick={() => handleTabChange("experiences")}
          className={`text-right transition-opacity cursor-pointer ${
            activeTab === "experiences" ? "opacity-100" : "opacity-40 hover:opacity-75"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Experience</h2>
          <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal/70 mt-1">
            HISTORY &amp; CLIENTS
          </p>
        </button>
      </div>

      {/* 2. TAMPILAN DESKTOP: RODA MELINGKAR (>= 1024px) */}
      <div className="hidden lg:flex relative my-auto mx-auto w-[660px] h-[660px] items-center justify-center">
        {/* Lingkaran Utama di Tengah */}
        <div className="relative z-20 w-[330px] h-[330px] rounded-full bg-white border border-brand-charcoal/15 shadow-sm p-8 flex flex-col items-center justify-center text-center">
          {activeItem.image ? (
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-28 h-20 object-cover rounded-xl border border-brand-charcoal/10 mb-3"
            />
          ) : (
            <div className="flex gap-2 mb-4">
              <div className="w-12 h-14 rounded-lg bg-brand-ivory border border-brand-charcoal/10 p-1.5 flex flex-col gap-1">
                <span className="w-4 h-1.5 rounded-full bg-brand-orange" />
                <span className="w-full h-1 rounded-full bg-brand-charcoal/20" />
                <span className="w-2/3 h-1 rounded-full bg-brand-charcoal/15" />
              </div>
              <div className="w-12 h-14 rounded-lg bg-brand-charcoal p-1.5 flex flex-col gap-1">
                <span className="w-5 h-1.5 rounded-full bg-brand-orange" />
                <span className="w-full h-1 rounded-full bg-white/30" />
                <span className="w-3/4 h-1 rounded-full bg-white/20" />
              </div>
            </div>
          )}

          <h3 className="text-lg font-bold tracking-tight">{activeItem.title}</h3>
          <p className="text-[10px] font-bold tracking-wide text-brand-charcoal/85 mt-0.5">
            {activeItem.subtitle}
          </p>
          <p className="text-[9px] font-medium text-brand-charcoal/45 mt-1">
            {activeItem.meta}
          </p>
          <p className="text-[11px] text-brand-charcoal/70 leading-relaxed mt-3 line-clamp-3">
            {activeItem.description}
          </p>

          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={handlePrev}
              className="w-7 h-7 rounded-full bg-brand-orange text-brand-ivory flex items-center justify-center text-xs hover:scale-110 hover:shadow-md hover:shadow-brand-orange/40 transition cursor-pointer"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="w-7 h-7 rounded-full bg-brand-orange text-brand-ivory flex items-center justify-center text-xs hover:scale-110 hover:shadow-md hover:shadow-brand-orange/40 transition cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* Kartu Mengelilingi Lingkaran */}
        {currentList.map((item, index) => {
          const stepAngle = 360 / currentList.length;
          const angleDeg = -90 + (index - activeIndex) * stepAngle;
          const angleRad = (angleDeg * Math.PI) / 180;
          const radius = 255;

          const x = Math.round(Math.cos(angleRad) * radius);
          const y = Math.round(Math.sin(angleRad) * radius);
          const isActive = index === activeIndex;

          return (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              style={{
                transform: `translate(${x}px, ${y}px) rotate(${angleDeg + 90}deg)`,
              }}
              className={`absolute z-10 w-36 p-2.5 rounded-xl bg-white transition-all duration-500 ease-out cursor-pointer flex flex-col items-center ${
                isActive
                  ? "border-2 border-brand-orange shadow-md scale-105 z-30"
                  : "border border-brand-charcoal/10 opacity-85 hover:opacity-100"
              }`}
            >
              <div className="w-full h-16 rounded-lg bg-brand-ivory border border-brand-charcoal/5 mb-2 flex items-center justify-center text-xs font-bold text-brand-charcoal/40">
                {item.id}
              </div>
              <span className="text-[7px] font-bold tracking-wider text-brand-charcoal/80 truncate w-full text-center">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. TAMPILAN MOBILE (< 1024px): LINGKARAN TENGAH + KARTU GESER BAWAH */}
      <div className="lg:hidden my-auto py-8 flex flex-col items-center">
        {/* Lingkaran Utama Mobile */}
        <div className="w-[310px] h-[310px] sm:w-[340px] sm:h-[340px] rounded-full bg-white border border-brand-charcoal/15 shadow-sm p-7 flex flex-col items-center justify-center text-center">
          <div className="flex gap-2 mb-3">
            <div className="w-10 h-12 rounded-lg bg-brand-ivory border border-brand-charcoal/10 p-1.5 flex flex-col gap-1">
              <span className="w-3.5 h-1 rounded-full bg-brand-orange" />
              <span className="w-full h-1 rounded-full bg-brand-charcoal/20" />
            </div>
            <div className="w-10 h-12 rounded-lg bg-brand-charcoal p-1.5 flex flex-col gap-1">
              <span className="w-4 h-1 rounded-full bg-brand-orange" />
              <span className="w-full h-1 rounded-full bg-white/30" />
            </div>
          </div>

          <h3 className="text-base font-bold tracking-tight">{activeItem.title}</h3>
          <p className="text-[9px] font-bold text-brand-charcoal/85 mt-0.5">
            {activeItem.subtitle}
          </p>
          <p className="text-[8px] font-medium text-brand-charcoal/45 mt-0.5">
            {activeItem.meta}
          </p>
          <p className="text-[11px] text-brand-charcoal/70 leading-relaxed mt-2.5 line-clamp-3">
            {activeItem.description}
          </p>

          <div className="flex items-center gap-3 mt-3.5">
            <button
              onClick={handlePrev}
              className="w-7 h-7 rounded-full bg-brand-orange text-brand-ivory flex items-center justify-center text-xs active:scale-95"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="w-7 h-7 rounded-full bg-brand-orange text-brand-ivory flex items-center justify-center text-xs active:scale-95"
            >
              →
            </button>
          </div>
        </div>

        {/* Kartu Mini Geser Horizontal di Bawah */}
        <div className="w-full max-w-md mt-8 flex gap-3 overflow-x-auto pb-2 px-1 snap-x">
          {currentList.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`snap-start shrink-0 w-36 p-2.5 rounded-xl bg-white text-left transition-all ${
                  isActive
                    ? "border-2 border-brand-orange shadow-xs"
                    : "border border-brand-charcoal/10 opacity-75"
                }`}
              >
                <div className="w-full h-16 rounded-lg bg-brand-ivory border border-brand-charcoal/5 mb-2 flex items-center justify-center text-xs font-bold text-brand-charcoal/40">
                  {item.id}
                </div>
                <p className="text-[8px] font-bold tracking-wide text-brand-charcoal/85 truncate">
                  {item.shortLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
