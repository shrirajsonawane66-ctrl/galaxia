"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home" },
  { href: "#lineup", label: "Lineup" },
  { href: "#experience", label: "Experience" },
  { href: "#gallery", label: "Gallery" },
  { href: "#register", label: "Register" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6",
        scrolled && "glass py-3"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-400 blur-md opacity-70 group-hover:opacity-100 transition" />
            <div className="relative w-full h-full rounded-full bg-[#000000] flex items-center justify-center border border-white/10">
              <span className="text-[10px] font-bold text-gradient">iG</span>
            </div>
          </div>
          <span className="font-space text-sm font-semibold tracking-wider hidden sm:block">
            iGALAXIA
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#register"
            className="relative group hidden sm:inline-flex"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-300" />
            <span className="relative px-5 py-2 rounded-full bg-[#000000] border border-white/10 text-xs font-space uppercase tracking-[0.2em] text-white group-hover:border-white/30 transition">
              Get Tickets
            </span>
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "block h-[1.5px] w-6 bg-white/60 transition-all duration-300",
                mobileOpen && "rotate-45 translate-y-[3.5px]"
              )}
            />
            <span
              className={cn(
                "block h-[1.5px] w-6 bg-white/60 transition-all duration-300",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-[1.5px] w-6 bg-white/60 transition-all duration-300",
                mobileOpen && "-rotate-45 -translate-y-[3.5px]"
              )}
            />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden fixed inset-x-0 top-0 pt-24 pb-8 px-6 glass transition-all duration-500",
          mobileOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-lg text-white/80 hover:text-white transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            onClick={() => setMobileOpen(false)}
            className="mt-4 text-center px-5 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-sm font-space uppercase tracking-[0.2em]"
          >
            Get Tickets
          </a>
        </div>
      </div>
    </nav>
  );
}
