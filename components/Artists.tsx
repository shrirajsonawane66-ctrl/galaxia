const artists = [
  {
    name: "ARIJIT SINGH",
    role: "Playback Singer",
    color: "#F9A8D4",
    glow: "rgba(236,72,153,0.65)",
    innerGrad: "#F9A8D4, #EC4899 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1595422656857-ced3a4a0ce25?auto=format&fit=crop&w=600&q=80",
    orbitSize: 380,
    orbitStart: 20,
    orbitDuration: 25,
    size: 118,
    dot: 6.49,
  },
  {
    name: "RAFTAAR",
    role: "Rapper",
    color: "#C084FC",
    glow: "rgba(139,92,246,0.6)",
    innerGrad: "#C084FC, #8B5CF6 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1591251436930-a1e858c633a1?auto=format&fit=crop&w=600&q=80",
    orbitSize: 540,
    orbitStart: 140,
    orbitDuration: 35,
    size: 96,
    dot: 5.28,
  },
  {
    name: "NEHA KAKKAR",
    role: "Singer",
    color: "#67E8F9",
    glow: "rgba(34,211,238,0.55)",
    innerGrad: "#67E8F9, #22D3EE 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1520872024865-3ff2805d8bb3?auto=format&fit=crop&w=600&q=80",
    orbitSize: 700,
    orbitStart: 260,
    orbitDuration: 45,
    size: 88,
    dot: 4.84,
  },
  {
    name: "DILJIT DOSANJH",
    role: "Singer / Songwriter",
    color: "#FCD34D",
    glow: "rgba(245,158,11,0.55)",
    innerGrad: "#FCD34D, #F59E0B 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1587397845856-e6cf49176c70?auto=format&fit=crop&w=600&q=80",
    orbitSize: 860,
    orbitStart: 60,
    orbitDuration: 55,
    size: 104,
    dot: 5.72,
  },
  {
    name: "SHREYA GHOSHAL",
    role: "Playback Singer",
    color: "#99F6E4",
    glow: "rgba(94,234,212,0.55)",
    innerGrad: "#99F6E4, #5EEAD4 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1522863602463-afebb8886ab2?auto=format&fit=crop&w=600&q=80",
    orbitSize: 1020,
    orbitStart: 200,
    orbitDuration: 65,
    size: 82,
    dot: 4.51,
  },
  {
    name: "AP DHILLON",
    role: "Singer / Producer",
    color: "#F9A8D4",
    glow: "rgba(244,114,182,0.55)",
    innerGrad: "#F9A8D4, #F472B6 60%, #000000 130%",
    image:
      "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=600&q=80",
    orbitSize: 1180,
    orbitStart: 320,
    orbitDuration: 75,
    size: 92,
    dot: 5.06,
  },
];

function ArtistButton({
  artist,
}: {
  artist: (typeof artists)[0];
}) {
  return (
    <div
      className="orbit-spin group/ring"
      style={
        {
          position: "absolute",
          top: "50%",
          left: "50%",
          pointerEvents: "none",
          width: `${artist.orbitSize}px`,
          height: `${artist.orbitSize}px`,
          marginLeft: `-${artist.orbitSize / 2}px`,
          marginTop: `-${artist.orbitSize / 2}px`,
          transform: `rotate(${artist.orbitStart}deg)`,
          "--orbit-start": `${artist.orbitStart}deg`,
          "--orbit-duration": `${artist.orbitDuration}s`,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute pointer-events-auto"
        style={{
          top: "50%",
          left: `${artist.orbitSize}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className="orbit-spin-reverse group-hover/ring:orbit-spin-paused"
          style={
            {
              transform: `rotate(-${artist.orbitStart}deg)`,
              "--orbit-start": `${-artist.orbitStart}deg`,
              "--orbit-duration": `${artist.orbitDuration}s`,
            } as React.CSSProperties
          }
        >
          <button
            aria-label={`Open ${artist.name}`}
            className="group/btn relative outline-none focus:ring-2 focus:ring-white/40 rounded-full transition-transform duration-300 hover:scale-110"
            style={{ width: artist.size, height: artist.size }}
          >
            <div
              className="relative"
              style={{ width: artist.size, height: artist.size }}
            >
              <span
                className="absolute inset-0 rounded-full blur-2xl opacity-70"
                style={{ background: artist.glow }}
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `
                    radial-gradient(circle at 50% 50%, #111 0%, #111 32%, transparent 32%),
                    repeating-radial-gradient(circle at 50% 50%, #0f0f0f 0px, #0f0f0f 1.5px, #1e1e1e 1.5px, #1e1e1e 3px),
                    #0a0a0a
                  `,
                  boxShadow: `inset 0 0 20px rgba(0,0,0,0.9), inset 0 0 3px rgba(255,255,255,0.15), 0 0 25px ${artist.glow}`,
                }}
              >
                <span
                  className="absolute inset-0 rounded-full pointer-events-none mix-blend-screen opacity-40"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(139,92,246,0.5), rgba(34,211,238,0.5), rgba(236,72,153,0.5), rgba(245,158,11,0.5), rgba(139,92,246,0.5))",
                    WebkitMaskImage:
                      "radial-gradient(circle at 50% 50%, transparent 30%, black 45%, black 92%, transparent 96%)",
                    maskImage:
                      "radial-gradient(circle at 50% 50%, transparent 30%, black 45%, black 92%, transparent 96%)",
                  }}
                />
                <span
                  className="absolute inset-0 rounded-full pointer-events-none opacity-25"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 30% at 30% 20%, rgba(255,255,255,0.5), transparent 60%)",
                  }}
                />
                <span
                  className="absolute rounded-full overflow-hidden"
                  style={{
                    inset: "30%",
                    background: `radial-gradient(circle at 35% 30%, ${artist.innerGrad})`,
                    boxShadow: `inset 0 0 10px rgba(0,0,0,0.4), 0 0 8px ${artist.glow}`,
                  }}
                >
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 55%)",
                    }}
                  />
                </span>
                <span
                  className="absolute rounded-full bg-[#000000]"
                  style={{
                    width: `${artist.dot}px`,
                    height: `${artist.dot}px`,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    boxShadow: "inset 0 0 4px rgba(0,0,0,0.9)",
                  }}
                />
              </div>
            </div>
            <span className="absolute left-1/2 -translate-x-1/2 top-full mt-3 whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass text-[10px] font-space uppercase tracking-[0.3em]"
                style={{ color: artist.color }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3 animate-spin"
                  style={{ animationDuration: "3s" }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
                  <circle cx="12" cy="12" r="2" />
                  <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
                </svg>
                {artist.name}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Artists() {
  return (
    <section id="lineup" className="relative z-10 py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
            <span className="text-xs font-space uppercase tracking-[0.4em] text-white/50">
              03 · Cosmic Line-Up
            </span>
            <div className="h-px w-10 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          </div>
          <h2 className="font-orbitron text-4xl md:text-6xl font-black leading-[1.05] mb-4">
            Every artist is a <span className="text-gradient-galaxy">record.</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Six vinyl worlds orbit the iGalaxia sun. Tap any record to meet
            the artist behind it.
          </p>
        </div>

        <div
          className="relative mx-auto"
          style={{ height: 780, maxWidth: 1280 }}
        >
          {[380, 540, 700, 860, 1020, 1180].map((r) => (
            <div
              key={r}
              className="absolute top-1/2 left-1/2 rounded-full border border-dashed pointer-events-none"
              style={{
                width: r,
                height: r,
                marginLeft: -r / 2,
                marginTop: -r / 2,
                borderColor: "rgba(255,255,255,0.05)",
              }}
            />
          ))}

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(236,72,153,0.55), rgba(139,92,246,0.35) 40%, transparent 70%)",
                  width: 280,
                  height: 280,
                  left: -140,
                  top: -140,
                }}
              />
              <div
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, #FFF7ED 0%, #FDE68A 20%, #F59E0B 45%, #EC4899 70%, #7C3AED 100%)",
                  boxShadow:
                    "0 0 80px rgba(236,72,153,0.55), 0 0 160px rgba(139,92,246,0.35), inset -20px -30px 60px rgba(0,0,0,0.4)",
                }}
              >
                <div className="text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 mx-auto text-white/90 mb-1"
                  >
                    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                  </svg>
                  <div className="font-orbitron font-black text-sm tracking-widest text-white/95">
                    iGALAXIA
                  </div>
                  <div className="text-[9px] font-space uppercase tracking-[0.3em] text-white/70 mt-1">
                    The Core
                  </div>
                </div>
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-64 md:h-64 rounded-full border border-white/10 pulse-ring" />
            </div>
          </div>

          {artists.map((artist) => (
            <ArtistButton key={artist.name} artist={artist} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {artists.map((a) => (
            <a
              key={a.name}
              href={`#artist-${a.name.replace(/\s+/g, "-").toLowerCase()}`}
              className="glass px-4 py-2 rounded-full text-xs font-space uppercase tracking-widest hover:border-white/30 transition flex items-center gap-2"
              style={{ color: a.color }}
            >
              <span className="w-4 h-4 rounded-full overflow-hidden border border-white/20 shrink-0">
                <img
                  src={a.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </span>
              {a.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
