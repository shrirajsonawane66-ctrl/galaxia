import ParticleCanvas from "@/components/ParticleCanvas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Artists from "@/components/Artists";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Register from "@/components/Register";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#000000] text-white overflow-hidden">
      <ParticleCanvas />

      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 15% 25%, rgba(139,92,246,0.15) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 85% 30%, rgba(6,182,212,0.10) 0%, transparent 50%), radial-gradient(ellipse 50% 40% at 50% 85%, rgba(236,72,153,0.08) 0%, transparent 50%), radial-gradient(ellipse 70% 30% at 50% 10%, rgba(168,85,247,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="noise fixed inset-0 z-[2] pointer-events-none" />

      <Navbar />
      <Hero />
      <Artists />
      <Experience />
      <Gallery />
      <Register />
      <Footer />
    </main>
  );
}
