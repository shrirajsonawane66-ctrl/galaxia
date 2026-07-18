const images = [
  {
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
    alt: "Crowd at concert",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
    alt: "Stage lights",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    alt: "DJ performance",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80",
    alt: "Festival crowd",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80",
    alt: "Concert atmosphere",
    span: "",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-[10px] font-space uppercase tracking-[0.5em] text-white/40 mb-4">
            Memories
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space">
            Past <span className="text-gradient">Moments</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm">
            Relive the magic from previous editions of iGalaxia.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img) => (
            <div
              key={img.alt}
              className={`relative rounded-2xl overflow-hidden group ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#000000]/0 group-hover:bg-[#000000]/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
