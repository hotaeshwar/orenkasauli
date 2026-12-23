"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import Navbar from "./Navbar";
import { ArrowUpRight } from "lucide-react";

const BOOKING_URL =
  "https://letsbook.me/booking/orenkasauli?checkin=2026-10-26&checkout=2026-10-27&adults=2&children=0";

const TYPEWRITER_TEXT = "A STAY ABOVE THE ORDINARY IN THE HEART OF KASAULI";

const HERO_SLIDES = [
  { src: "/images/hero/hero1.png", alt: "OREN Kasauli Luxury Retreat View 1" },
  { src: "/images/hero/hero2.png", alt: "OREN Kasauli Luxury Retreat View 2" },
  { src: "/images/hero/hero3.png", alt: "OREN Kasauli Luxury Retreat View 3" },
  { src: "/images/hero/hero4.png", alt: "OREN Kasauli Luxury Retreat View 4" },
  { src: "/images/hero/hero5.png", alt: "OREN Kasauli Luxury Retreat View 5" },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [containerHeight, setContainerHeight] = useState("100vh");

  // Automatic 1 -> 2 -> 3 -> 4 slider (no dots, no arrows)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => clearInterval(slideTimer);
  }, [shouldReduceMotion]);

  // Looping Typewriter Effect (types, pauses, erases, repeats)
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let timer;
    if (!isDeleting) {
      if (charIndex < TYPEWRITER_TEXT.length) {
        timer = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 100);
      } else {
        // Hold full phrase for 2.6 seconds so guests can comfortably read it
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2600);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setCharIndex((prev) => prev - 1);
        }, 50);
      } else {
        // Brief pause before typing again
        timer = setTimeout(() => {
          setIsDeleting(false);
        }, 500);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, shouldReduceMotion]);

  const currentHeadingText = shouldReduceMotion
    ? TYPEWRITER_TEXT
    : TYPEWRITER_TEXT.slice(0, charIndex);

  const ghostRemainder = shouldReduceMotion
    ? ""
    : TYPEWRITER_TEXT.slice(charIndex);

  useEffect(() => {
    // Check if screen is small or iPad and calculate responsive container height
    const calculateLayout = () => {
      if (typeof window === "undefined") return;
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Detect iPad devices by common resolutions or user agent
      const isIPad =
        (width === 768 && height === 1024) ||
        (width === 820 && height === 1180) ||
        (width === 834 && height === 1194) ||
        (width === 1024 && height === 1366) ||
        (height === 768 && width === 1024) ||
        (height === 820 && width === 1180) ||
        (height === 834 && width === 1194) ||
        (height === 1024 && width === 1366) ||
        navigator.userAgent.includes("iPad") ||
        (navigator.userAgent.includes("Macintosh") && "ontouchend" in document);

      setIsSmallScreen(width < 768 && !isIPad);

      // Height based on screen type to maintain optimal video aspect ratio & prevent stretching
      if (width < 768 && !isIPad) {
        // Mobile phones (portrait)
        setContainerHeight(`${Math.min(height * 0.6, 500)}px`);
      } else if (isIPad) {
        // iPads: fixed height based on width to maintain proper 16:9 aspect ratio without stretching
        setContainerHeight(`${Math.min(width * 0.5625, height * 0.6)}px`);
      } else if (width < 1024) {
        // Other tablets and small laptops
        setContainerHeight(`${Math.min(height * 0.7, 600)}px`);
      } else {
        // Desktop
        setContainerHeight("100vh");
      }
    };

    calculateLayout();

    let resizeTimeout;
    const throttledResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        calculateLayout();
      }, 250);
    };

    const handleOrientationChange = () => {
      setTimeout(() => {
        calculateLayout();
      }, 350);
    };

    window.addEventListener("resize", throttledResize, { passive: true });
    window.addEventListener("orientationchange", handleOrientationChange, { passive: true });

    return () => {
      window.removeEventListener("resize", throttledResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <>
      {/* Transparent Fixed Header / Navbar rendered outside overflow-hidden viewport */}
      <Navbar />

      {/* 1. Full-Viewport Automatic Hero Image Slider (Sequence 1–4, No Dots / Arrows) */}
      <section
        id="hero-viewport"
        className="relative w-full overflow-hidden bg-black flex flex-col justify-between"
        style={{
          height: containerHeight,
          minHeight: isSmallScreen ? "320px" : "480px",
        }}
      >
        {/* High-Resolution Responsive Slider */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  isActive
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  loading="eager"
                  quality={95}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
          {/* Ambient subtle vignette for luxury contrast and white navbar readability */}
          <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/50 via-transparent to-black/35 pointer-events-none" />
        </div>
      </section>

      {/* 2. Hero Content Section (Positioned Directly Below Hero Video) */}
      <section
        id="hero-intro"
        className="relative w-full bg-[#cd9932] text-[#ffffff] py-14 sm:py-18 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#ffffff]/25 z-10 overflow-hidden"
      >
        {/* Ambient Resort Background with White Light Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <Image
            src="/images/gallery/galler12.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-[#cd9932]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-[rgba(30,25,18,0.28)] pointer-events-none" />
        </div>

        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
          {/* Eyebrow Accent */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5">
            <span className="w-10 sm:w-14 h-[2px] bg-[#ffffff]" aria-hidden="true" />
            <span
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#ffffff]"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              WELCOME TO OREN KASAULI
            </span>
            <span className="w-10 sm:w-14 h-[2px] bg-[#ffffff]" aria-hidden="true" />
          </div>

          {/* H1 Main Heading with Zero-Layout-Shift Typewriter */}
          <h1
            className="font-serif text-[#ffffff] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-wide uppercase leading-tight mb-4 sm:mb-5 max-w-4xl select-none"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            {/* Screen reader full text */}
            <span className="sr-only">{TYPEWRITER_TEXT}</span>

            {/* Zero-Layout-Shift Typewriter Text */}
            <span aria-hidden="true" className="inline relative">
              <span>{currentHeadingText}</span>
              {/* Zero-width cursor container guarantees 0px horizontal layout shift */}
              {!shouldReduceMotion && (
                <span className="inline-block w-0 relative align-middle" aria-hidden="true">
                  <span className="absolute left-0.5 sm:left-1 top-1/2 -translate-y-1/2 w-[2px] sm:w-[3px] h-[0.8em] bg-[#b88524] rounded-full animate-pulse" />
                </span>
              )}
              {/* Invisible ghost remainder locks width, height, and line wraps */}
              {ghostRemainder && (
                <span className="opacity-0 select-none pointer-events-none" aria-hidden="true">
                  {ghostRemainder}
                </span>
              )}
            </span>
          </h1>

          {/* Hero Lead Paragraph - Reduced Font Size for Better Hierarchy */}
          <p
            className="font-sans text-xs sm:text-sm md:text-base text-[#ffffff] font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 tracking-normal"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Discover a mountain retreat where beautiful valley views, thoughtful comforts and warm hospitality come together. Experience the charm of Kasauli with a stay designed for relaxation, connection and memorable moments.
          </p>

          {/* Action Buttons: Primary (BOOK YOUR STAY) & Secondary (EXPLORE OREN) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-5 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
            {/* Primary CTA: BOOK YOUR STAY */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase whitespace-nowrap text-[#b88524] bg-[#ffffff] hover:bg-white/90 border-2 border-[#ffffff] shadow-[0_4px_18px_rgba(255,255,255,0.35)] hover:shadow-[0_8px_24px_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.16em] text-center overflow-hidden"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              aria-label="Book Your Stay at OREN Kasauli"
            >
              <span
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10">BOOK YOUR STAY</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 text-[#b88524] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Secondary CTA: EXPLORE OREN */}
            <a
              href="#about"
              className="w-full sm:w-auto relative inline-flex items-center justify-center rounded-full font-bold uppercase whitespace-nowrap text-[#ffffff] hover:text-[#b88524] bg-transparent hover:bg-[#ffffff] border-2 border-[#ffffff] transition-all duration-300 px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.16em] text-center hover:shadow-[0_4px_16px_rgba(255,255,255,0.25)] hover:-translate-y-0.5 active:translate-y-0"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              aria-label="Explore OREN Kasauli"
            >
              <span>EXPLORE OREN</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
