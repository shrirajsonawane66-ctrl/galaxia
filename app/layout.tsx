import type { Metadata } from "next";
import { Inter, Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "iGalaxia 2025 — Where Music Meets the Cosmos",
  description:
    "iGalaxia is the premier college music festival — a galactic fusion of sound, light, and celebration. Register now for an interstellar experience.",
  openGraph: {
    title: "iGalaxia 2025 — Where Music Meets the Cosmos",
    description: "A galactic music festival experience. Register now.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable}`}
    >
      <body className="antialiased bg-[#000000] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
