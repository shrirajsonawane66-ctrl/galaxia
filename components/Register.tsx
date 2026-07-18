"use client";

import { useState, FormEvent } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    ticket: "general",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to register");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="register" className="relative py-32">
        <div className="mx-auto max-w-lg px-6 text-center">
          <div className="glass rounded-3xl p-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-6">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="text-2xl font-space font-bold text-gradient mb-3">
              You&apos;re In!
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Welcome to iGalaxia 2025. Check your email for your cosmic
              boarding pass.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-[10px] font-space uppercase tracking-[0.5em] text-white/40 mb-4">
            Join Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space">
            Secure Your <span className="text-gradient">Pass</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm">
            Register now to secure your spot at the most anticipated music
            festival of the year.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-space uppercase tracking-[0.2em] text-white/40 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-fuchsia-500/50 transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-space uppercase tracking-[0.2em] text-white/40 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-fuchsia-500/50 transition"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-space uppercase tracking-[0.2em] text-white/40 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-fuchsia-500/50 transition"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-[10px] font-space uppercase tracking-[0.2em] text-white/40 mb-2">
                  College / Institution
                </label>
                <input
                  type="text"
                  required
                  value={form.college}
                  onChange={(e) =>
                    setForm({ ...form, college: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-fuchsia-500/50 transition"
                  placeholder="Your college"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-space uppercase tracking-[0.2em] text-white/40 mb-2">
                Ticket Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "general", label: "General", price: "₹999" },
                  { value: "vip", label: "VIP", price: "₹2,499" },
                  { value: "vvip", label: "VVIP", price: "₹4,999" },
                ].map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setForm({ ...form, ticket: t.value })}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      form.ticket === t.value
                        ? "border-fuchsia-500/50 bg-fuchsia-500/10"
                        : "border-white/10 bg-white/5"
                    }`}
                  >
                    <div className="text-xs font-space font-semibold text-white/80">
                      {t.label}
                    </div>
                    <div className="text-[10px] text-gradient mt-1">
                      {t.price}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-xs text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="relative w-full group disabled:opacity-50"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-400 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition duration-500" />
              <span className="relative block w-full py-3.5 rounded-full bg-[#000000] border border-white/10 text-sm font-space uppercase tracking-[0.25em] text-white">
                {loading ? "Processing..." : "Register Now"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
