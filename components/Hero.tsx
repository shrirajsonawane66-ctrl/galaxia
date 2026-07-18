export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full border border-white/[0.06]" />
        <div className="absolute w-[850px] h-[850px] md:w-[1200px] md:h-[1200px] rounded-full border border-white/[0.04]" />
      </div>

      <div className="relative max-w-6xl mx-auto text-center">
        <h1 className="font-orbitron font-black uppercase leading-[0.9] tracking-tight">
          <span className="block text-[15vw] md:text-[10vw] shimmer-text">
            iGalaxia
          </span>
          <span className="block text-lg md:text-2xl mt-4 font-space font-light tracking-[0.5em] text-white/70">
            WHERE MUSIC MEETS THE COSMOS
          </span>
        </h1>

        <p className="mt-8 max-w-2xl mx-auto text-white/60 text-base md:text-lg leading-relaxed">
          Three days. Four stages. Fifty thousand souls under one nebula sky.
          The largest college music festival returns for its most electrifying
          edition yet.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#register"
            className="group relative inline-flex items-center gap-2 bg-white text-[#000000] hover:bg-white/90 font-space font-semibold rounded-full h-14 px-8 text-base overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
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
                className="w-5 h-5 mr-2"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
              Register Now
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
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </a>
          <a
            href="#lineup"
            className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/5 hover:border-white/40 text-white font-space rounded-full h-14 px-8 text-base transition"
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
              className="w-4 h-4 mr-2 fill-white"
            >
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
            Watch Highlights
          </a>
        </div>

        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] font-space uppercase tracking-[0.5em] text-white/40">
            Scroll
          </span>
          <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-white/70 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
