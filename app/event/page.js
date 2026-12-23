"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Sparkles, Users, Flame, ArrowUpRight, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";

const TYPEWRITER_TEXT = "Events & Celebrations";

const EVENT_EXPERIENCES = [
  {
    id: "intimate-weddings",
    title: "Intimate Mountain Celebrations",
    subtitle: "Mehendi, Engagements & Boutique Gatherings",
    description:
      "Celebrate life's milestones amidst pine-scented mountain air and panoramic Shivalik views. Our serene open-air spaces and attentive hospitality create an effortless backdrop for intimate family gatherings.",
    image: "/images/gallery/galler11.jpg",
    icon: Sparkles,
    highlights: ["Panoramic Hilltop Backdrop", "Curated Pure-Veg Menus", "Boutique Stay Packages"],
  },
  {
    id: "corporate-retreats",
    title: "Executive & Team Retreats",
    subtitle: "Offsites, Strategy Sessions & Wellness Escapes",
    description:
      "Step away from city noise into a calm Himalayan sanctuary designed for focused thinking, team bonding, and rejuvenation with high-speed Wi-Fi, tailored dining, and guided nature walks.",
    image: "/images/gallery/galler12.jpg",
    icon: Users,
    highlights: ["Peaceful Workspaces", "Guided Nature Trails", "Full-Property Buyout Option"],
  },
  {
    id: "private-dining",
    title: "Open-to-Sky Dining & Bonfires",
    subtitle: "Birthday Dinners, Anniversaries & Starlit Evenings",
    description:
      "Host a memorable evening under the Kasauli stars with warm bonfire setups, acoustic ambiance, and freshly prepared pure vegetarian delicacies served at our scenic terrace.",
    image: "/images/gallery/galler15.jpg",
    icon: Flame,
    highlights: ["Starlit Terrace Setup", "Custom Celebration Cakes", "Cozy Bonfire Evenings"],
  },
];

export default function EventPage() {
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    if (!isDeleting) {
      if (charIndex < TYPEWRITER_TEXT.length) {
        timer = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 110);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2400);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setCharIndex((prev) => prev - 1);
        }, 55);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
        }, 450);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting]);

  const currentHeadingText = TYPEWRITER_TEXT.slice(0, charIndex);

  return (
    <div className="relative min-h-screen w-full bg-[#cd9932] text-[#ffffff] overflow-x-hidden selection:bg-[#ffffff] selection:text-white">
      {/* Navigation Bar */}
      <Navbar />

      {/* Top Hero Banner */}
      <section className="relative min-h-[220px] sm:min-h-[250px] md:min-h-[280px] flex items-center justify-center pt-24 sm:pt-28 md:pt-32 pb-6 sm:pb-8 px-4 overflow-hidden border-b border-[#ffffff]/25 bg-black">
        <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none" aria-hidden="true">
          <Image
            src="/images/gallery/topimage.jpg"
            alt="OREN Kasauli Events Banner"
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
            className="font-serif text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-[0.04em] leading-tight min-h-[1.25em] flex items-center justify-center break-words drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            <span>{currentHeadingText}</span>
            <span
              className="inline-block w-[2.5px] sm:w-[3.5px] h-[0.8em] bg-[#b88524] ml-2 animate-pulse align-middle"
              aria-hidden="true"
            />
          </h1>
        </div>
      </section>

      {/* Main Events Content */}
      <main className="relative w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Intro Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 sm:w-14 h-[2px] bg-[#ffffff] rounded-full" aria-hidden="true" />
              <span
                className="text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#ffffff]"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                CURATED EXPERIENCES
              </span>
              <span className="w-10 sm:w-14 h-[2px] bg-[#ffffff] rounded-full" aria-hidden="true" />
            </div>
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-[#ffffff] mb-4"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Gatherings Framed by the Himalayas
            </h2>
            <p
              className="text-xs sm:text-sm md:text-[15px] text-[#ffffff]/85 leading-relaxed"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              Whether you are planning an intimate family celebration, a serene corporate offsite, or a private starlit dinner, OREN Kasauli offers thoughtful spaces and bespoke hospitality.
            </p>
          </div>

          {/* Event Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-20">
            {EVENT_EXPERIENCES.map((ev, index) => {
              const Icon = ev.icon;
              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
                  className="group bg-[#b88524] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ffffff]/25 shadow-[0_10px_30px_rgba(255,255,255,0.06)] hover:shadow-[0_18px_40px_rgba(255,255,255,0.14)] hover:border-[#ffffff]/40 transition-all duration-300 flex flex-col"
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-900">
                    <Image
                      src={ev.image}
                      alt={ev.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#cd9932]/95 backdrop-blur-md flex items-center justify-center text-[#ffffff] shadow-md">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <span
                        className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffffff]/75 block mb-1"
                        style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                      >
                        {ev.subtitle}
                      </span>
                      <h3
                        className="font-serif text-xl sm:text-2xl font-medium text-[#ffffff] mb-2.5 leading-snug"
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      >
                        {ev.title}
                      </h3>
                      <p
                        className="text-xs sm:text-sm text-[#ffffff]/85 leading-relaxed mb-4"
                        style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                      >
                        {ev.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-[#ffffff]/25">
                      {ev.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#ffffff]"
                          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ffffff] flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bottom Inquiry Banner */}
          <div className="bg-[#b88524] text-[#ffffff] border border-[#ffffff]/30 rounded-3xl p-6 sm:p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="text-center md:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 text-[#ffffff] text-xs uppercase tracking-[0.22em] font-semibold mb-2">
                <Calendar className="w-4 h-4" />
                <span>Plan Your Event</span>
              </div>
              <h3
                className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-[#ffffff] mb-2"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Let Us Tailor Your Celebration
              </h3>
              <p
                className="text-xs sm:text-sm text-[#ffffff]/90 leading-relaxed"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                Reach out to our hospitality team for custom group bookings, dining arrangements, and event availability in Kasauli.
              </p>
            </div>

            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 rounded-full font-semibold uppercase text-[#b88524] bg-[#ffffff] hover:bg-[#b88628] shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-xs sm:text-sm tracking-[0.14em] whitespace-nowrap"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              <span>INQUIRE NOW</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
