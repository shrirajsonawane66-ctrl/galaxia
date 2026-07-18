"use client";

import { useEffect, useRef } from "react";

interface Star3D {
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  hue: number;
  note: string;
}

interface TwinkleStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
}

const notes = ["♪", "♫", "♩", "♬", "♭", "♮"];

function beatEnvelope(t: number): number {
  const phase = t % 1;
  if (phase < 0.08) return Math.sin((phase / 0.08) * Math.PI * 0.5);
  const decay = 1 - (phase - 0.08) / 0.92;
  return Math.max(0, decay * decay);
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let fallingNotes: Star3D[] = [];
    let twinkleStars: TwinkleStar[] = [];
    const center = { x: 0, y: 0 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      center.x = canvas.width / 2;
      center.y = canvas.height / 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(scrollTop / maxScroll, 1);
      speedRef.current = 1 + progress * 10;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    for (let i = 0; i < 400; i++) {
      twinkleStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
      });
    }

    const maxZ = 1200;
    const starCount = 1000;

    for (let i = 0; i < starCount; i++) {
      fallingNotes.push({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        z: (i / starCount) * maxZ + (Math.random() - 0.5) * (maxZ / starCount) * 2,
        size: Math.random() * 2.5 + 0.3,
        speed: Math.random() * 10 + 4,
        hue: Math.random() * 80 + 220,
        note: notes[Math.floor(Math.random() * notes.length)],
      });
    }

    const animate = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const beatTime = now / 1000;
      const bpm = 128;
      const beatInterval = 60 / bpm;
      const beatPhase = (beatTime % beatInterval) / beatInterval;
      const beat = beatEnvelope(beatPhase);

      for (const s of twinkleStars) {
        const twinkle = 0.5 + 0.5 * Math.sin(now * s.speed + s.phase);
        const a = s.alpha * (0.3 + 0.7 * twinkle);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.8 + 0.4 * twinkle), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
        ctx.fill();
      }

      const nebula1 = ctx.createRadialGradient(
        canvas.width * 0.2, canvas.height * 0.3, 0,
        canvas.width * 0.2, canvas.height * 0.3, canvas.width * 0.5
      );
      nebula1.addColorStop(0, "rgba(88, 28, 135, 0.06)");
      nebula1.addColorStop(0.5, "rgba(30, 58, 138, 0.04)");
      nebula1.addColorStop(1, "transparent");
      ctx.fillStyle = nebula1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const nebula2 = ctx.createRadialGradient(
        canvas.width * 0.8, canvas.height * 0.7, 0,
        canvas.width * 0.8, canvas.height * 0.7, canvas.width * 0.4
      );
      nebula2.addColorStop(0, "rgba(15, 118, 110, 0.04)");
      nebula2.addColorStop(1, "transparent");
      ctx.fillStyle = nebula2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const nebula3 = ctx.createRadialGradient(
        canvas.width * 0.5, canvas.height * 0.1, 0,
        canvas.width * 0.5, canvas.height * 0.1, canvas.width * 0.3
      );
      nebula3.addColorStop(0, "rgba(236, 72, 153, 0.04)");
      nebula3.addColorStop(1, "transparent");
      ctx.fillStyle = nebula3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (beat > 0.05) {
        const flashGrad = ctx.createRadialGradient(
          center.x, center.y, 0,
          center.x, center.y, canvas.width * 0.6 * beat
        );
        flashGrad.addColorStop(0, `rgba(220, 200, 255, ${beat * 0.08})`);
        flashGrad.addColorStop(1, "transparent");
        ctx.fillStyle = flashGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      const speedMul = speedRef.current;

      for (const star of fallingNotes) {
        star.z -= star.speed * speedMul;

        if (star.z <= 0) {
          star.z = maxZ;
          star.x = (Math.random() - 0.5) * 2000;
          star.y = (Math.random() - 0.5) * 2000;
          star.speed = Math.random() * 10 + 4;
          star.note = notes[Math.floor(Math.random() * notes.length)];
        }

        const scale = maxZ / star.z;
        const px = star.x * scale + center.x;
        const py = star.y * scale + center.y;
        const baseFontSize = star.size * scale * 0.5;
        const alpha = Math.min(1, (1 - star.z / maxZ) * 2);

        if (px < -100 || px > canvas.width + 100 || py < -100 || py > canvas.height + 100) continue;

        const zDelay = 1 - star.z / maxZ;
        const localBeat = beatEnvelope((beatPhase + zDelay * 0.3) % 1);
        const beatBoost = 1 + localBeat * 1.2;
        const fontSize = baseFontSize * (1 + localBeat * 0.3);

        if (fontSize > 6) {
          const glowSize = fontSize * 3 * beatBoost;
          const glowAlpha = Math.min(0.8, alpha * (0.5 + localBeat * 0.6));
          const gradient = ctx.createRadialGradient(px, py, 0, px, py, glowSize);
          gradient.addColorStop(0, `hsla(${star.hue}, 100%, 95%, ${glowAlpha})`);
          gradient.addColorStop(0.4, `hsla(${star.hue}, 80%, 75%, ${glowAlpha * 0.5})`);
          gradient.addColorStop(1, "transparent");
          ctx.fillStyle = gradient;
          ctx.fillRect(px - glowSize, py - glowSize, glowSize * 2, glowSize * 2);

          const trailLen = Math.min(fontSize * 1.2, 45);
          const trailAlpha = Math.min(0.6, alpha * (0.3 + localBeat * 0.3));
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(
            px + (px - center.x) * 0.03 * trailLen,
            py + (py - center.y) * 0.03 * trailLen
          );
          ctx.strokeStyle = `hsla(${star.hue}, 90%, 90%, ${trailAlpha})`;
          ctx.lineWidth = Math.max(1.5, fontSize * 0.25 * (1 + localBeat * 0.5));
          ctx.stroke();
        }

        ctx.font = `${Math.max(8, fontSize)}px "Arial Unicode MS", "Segoe UI Symbol", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = `hsla(${star.hue}, 100%, 90%, ${alpha * (0.6 + localBeat * 0.8)})`;
        ctx.shadowBlur = fontSize * (0.8 + localBeat * 1.5);
        const brightness = 100;
        ctx.fillStyle = `hsla(${star.hue}, ${70 + localBeat * 30}%, ${brightness}%, ${alpha * (0.9 + localBeat * 0.1)})`;
        ctx.fillText(star.note, px, py);
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
