import skillsData from "../data/skills.json";

function SkillCard({ item }) {
  return (
    <div className="bg-white rounded-2xl border border-brand-charcoal/10 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-orange" />
          <h3 className="font-sans font-semibold text-base text-brand-charcoal">
            {item.category}
          </h3>
        </div>
        <span className="font-sans text-xs font-medium text-brand-charcoal/40">
          {item.id}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {item.skills.map((skill) => (
          <span
            key={skill}
            className="bg-brand-primary border border-brand-charcoal/10 text-brand-charcoal/80 text-xs font-medium px-3 py-1.5 rounded-lg hover:-translate-y-1 transition-all duration-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const topCards = skillsData.slice(0, 2);
  const bottomCards = skillsData.slice(2, 4);

  return (
    <section
      id="about"
      className="bg-brand-primary text-brand-charcoal px-6 md:px-10 lg:px-16 py-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12 lg:gap-16">
        {/* Top 2 Skill Cards (Desktop/Tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-x-48">
          {topCards.map((item) => (
            <SkillCard key={item.id} item={item} />
          ))}
        </div>

        {/* Center About Me Block */}
        <div className="max-w-xl mx-auto text-center flex flex-col items-center">
          <span className="inline-block bg-brand-orange/15 text-brand-orange text-xs font-semibold px-3.5 py-1 rounded-full mb-4">
            About Me
          </span>

          <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-brand-charcoal">
            Hilmy Arsyad Adabi
          </h2>

          <p className="mt-2 font-sans text-sm sm:text-base font-semibold text-brand-charcoal/80">
            FullStack Developer <span className="text-brand-orange mx-1">|</span>{" "}
            AI Engineer
          </p>

          <p className="mt-4 text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
            Building scalable end-to-end web applications and intelligent
            AI-driven solutions. Focused on bridging clean interface engineering
            with modern LLM workflows, turning complex data and ideas into fast,
            intuitive digital products.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-brand-orange text-brand-primary font-sans text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-orange/40 active:scale-95"
          >
            Connect
          </a>
        </div>

        {/* Bottom 2 Skill Cards (Desktop/Tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-x-48">
          {bottomCards.map((item) => (
            <SkillCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
