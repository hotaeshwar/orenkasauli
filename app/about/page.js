"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#cd9932] text-[#ffffff] overflow-x-hidden selection:bg-[#ffffff] selection:text-white">
      <Navbar />

      {/* Top Hero Banner */}
      <section className="relative min-h-[220px] sm:min-h-[250px] md:min-h-[280px] flex items-center justify-center pt-24 sm:pt-28 md:pt-32 pb-6 sm:pb-8 px-4 overflow-hidden border-b border-[#ffffff]/25 bg-black">
        <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none" aria-hidden="true">
          <Image
            src="/images/gallery/topimage.jpg"
            alt="About OREN Kasauli Banner"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-black/50 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 pointer-events-none" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full px-2 flex flex-col items-center">
          <h1
            className="font-serif text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-[0.04em] leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            About OREN Kasauli
          </h1>
        </div>
      </section>

      <main className="relative w-full bg-transparent">
        <AboutSection />
        <ServicesSection />
      </main>
    </div>
  );
}
