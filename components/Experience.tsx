const features = [
  {
    title: "Cosmic Stage",
    desc: "A 360° immersive stage with holographic projections and next-gen laser systems that bend light around the audience.",
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-transparent",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-fuchsia-400"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: "Zero Gravity Zone",
    desc: "Defy gravity in our anti-gravity dance pit — an experience that literally lifts you off your feet.",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-cyan-400"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Starlight VIP",
    desc: "Exclusive VIP lounge with celestial cocktails, private viewing decks, and meet-and-greet access.",
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-amber-400"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "Meteor Lounge",
    desc: "A retro-futuristic lounge with arcade games, VR experiences, and pop-up performances between main sets.",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-emerald-400"
      >
        <path d="M20.2 20.2L3.8 3.8M3.8 20.2L20.2 3.8" />
      </svg>
    ),
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-[10px] font-space uppercase tracking-[0.5em] text-white/40 mb-4">
            The Experience
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space">
            Beyond the <span className="text-gradient">Music</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm">
            iGalaxia is more than a festival — it&apos;s a full sensory journey
            across the cosmos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="relative group rounded-2xl overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative glass rounded-2xl p-8 h-full">
                <div className="w-12 h-12 rounded-xl glass-light flex items-center justify-center mb-5">
                  {f.icon}
                </div>
                <h3 className="text-lg font-space font-semibold text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
