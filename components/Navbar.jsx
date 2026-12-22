"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";

// Navigation items
const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Our Rooms", href: "/room-and-tariff" },
  { name: "Event", href: "/event" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const BOOKING_URL =
  "https://letsbook.me/booking/orenkasauli?checkin=2026-10-26&checkout=2026-10-27&adults=2&children=0";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeHref = pathname;

  // Instant background appearance when user begins scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open & pause Lenis
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.stop();
      }
    } else {
      document.body.style.overflow = "unset";
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = "unset";
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.start();
      }
    };
  }, [mobileMenuOpen]);

  // Close mobile menu and smoothly scroll to top when clicking active Home link
  const handleNavClick = (e, href) => {
    setMobileMenuOpen(false);

    if (href === "/" && pathname === "/") {
      e.preventDefault();
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      suppressHydrationWarning
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${scrolled
        ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(16,52,48,0.08)] border-b border-[#103430]/10"
        : "bg-transparent border-b border-transparent shadow-none"
        }`}
    >
      {/* Main Always-Transparent Navbar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24 xl:h-28">
          {/* Logo — Displayed ~60% larger, scaled responsively for mobile, iPad Mini/Air/Pro, and desktop */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#103430] rounded-full"
              aria-label="OREN Kasauli Homepage"
            >
              <div className="relative h-14 sm:h-16 md:h-20 lg:h-[72px] xl:h-[84px] w-auto flex items-center">
                <Image
                  src="/images/orenkasauli-logo.png"
                  alt="OREN Kasauli Logo"
                  width={278}
                  height={186}
                  priority
                  loading="eager"
                  style={{ width: "auto" }}
                  className={`h-full w-auto object-contain transition-all duration-300 hover:scale-[1.02] ${scrolled
                    ? "filter drop-shadow-[0_2px_6px_rgba(16,52,48,0.18)]"
                    : "filter brightness-110 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                    }`}
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links — TabSlide Design */}
          <LayoutGroup id="desktop-nav">
            <nav className="hidden lg:flex items-center gap-0.5 lg:gap-1 xl:gap-1.5 relative">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] lg:text-[11px] xl:text-[13px] uppercase tracking-[0.06em] lg:tracking-[0.08em] xl:tracking-[0.12em] font-semibold transition-colors duration-200 z-10 whitespace-nowrap rounded-full ${scrolled
                      ? isActive
                        ? "text-[#103430]"
                        : "text-[#103430]/80 hover:text-[#103430] hover:bg-[#103430]/8"
                      : isActive
                        ? "text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]"
                        : "text-white/90 hover:text-white hover:bg-white/12 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
                      }`}
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    {/* Active TabSlide Pill & Glowing Tubelight Bar */}
                    {isActive && (
                      <>
                        <motion.span
                          layoutId="desktop-tabslide-bg"
                          className={`absolute inset-0 rounded-full -z-10 ${scrolled
                            ? "bg-[#103430]/8 border border-[#103430]/12"
                            : "bg-white/15 backdrop-blur-sm border border-white/25 shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
                            }`}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                        />
                        <motion.span
                          layoutId="desktop-tabslide-bar"
                          className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full pointer-events-none ${
                            scrolled ? "bg-white/85" : "bg-white/75"
                          }`}
                          style={{
                            boxShadow: scrolled
                              ? "0 0 4px rgba(255,255,255,0.6), 0 0 8px rgba(16,52,48,0.22)"
                              : "0 0 5px rgba(255,255,255,0.45), 0 -2px 8px rgba(255,255,255,0.22)",
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                        >
                          {/* Soft upward tubelight aura */}
                          <span
                            className={`absolute -top-1.5 left-1.5 right-1.5 h-1.5 rounded-full blur-[2px] pointer-events-none ${
                              scrolled ? "bg-[#103430]/10" : "bg-white/15"
                            }`}
                          />
                        </motion.span>
                      </>
                    )}
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              {/* BOOK NOW CTA Button in Desktop Navbar with Forest Green & Hover Animation */}
              <a
                id="navbar-book-now-button"
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center rounded-full font-semibold uppercase whitespace-nowrap text-[#FFF6F6] bg-[#103430] hover:bg-[#0b2421] border border-[#103430] shadow-[0_4px_16px_rgba(16,52,48,0.35)] hover:shadow-[0_8px_24px_rgba(16,52,48,0.55)] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-95 transition-all duration-300 ml-1.5 lg:ml-2.5 xl:ml-5 px-3 lg:px-4 xl:px-5 py-1.5 xl:py-2 text-[10px] lg:text-[11px] xl:text-xs tracking-[0.1em] xl:tracking-[0.16em] overflow-hidden"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                aria-label="Book Now (opens reservation system)"
              >
                {/* Shimmer sweep effect */}
                <span
                  className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                  aria-hidden="true"
                />
                <span className="relative z-10">BOOK NOW</span>
              </a>
            </nav>
          </LayoutGroup>

          {/* Mobile / Tablet Controls (Phones, iPhone Air/Pro, iPad Mini/Air/Pro) */}
          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            {/* Direct Book Now Button on Mobile/Tablet */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center rounded-full font-semibold uppercase whitespace-nowrap text-[#FFF6F6] bg-[#103430] hover:bg-[#0b2421] border border-[#103430] shadow-[0_3px_12px_rgba(16,52,48,0.35)] hover:shadow-[0_6px_20px_rgba(16,52,48,0.55)] active:scale-95 transition-all duration-300 px-2.5 sm:px-4 py-1.5 md:py-2 text-[10px] sm:text-[11px] md:text-xs tracking-[0.1em] sm:tracking-[0.14em] md:tracking-[0.16em] overflow-hidden"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              aria-label="Book Now"
            >
              <span
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10">BOOK NOW</span>
            </a>

            {/* Bento 2x2 Architectural Grid-to-Cross Luxury Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`relative z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#103430] active:scale-90 cursor-pointer ${mobileMenuOpen
                ? "bg-[#103430] text-white border-[#103430] shadow-md"
                : scrolled
                  ? "bg-white/95 hover:bg-white text-[#103430] border-[#103430]/25 shadow-sm"
                  : "bg-black/40 hover:bg-black/60 text-white border-white/25 backdrop-blur-md shadow-md"
                }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              <motion.div
                animate={{ rotate: mobileMenuOpen ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="relative w-5 h-5 flex items-center justify-center"
              >
                {/* 4 architectural squares in 2x2 grid -> morph into a crisp cross (+ rotated 45deg = X) */}
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { x: 0, y: 0, width: "16px", height: "2px", borderRadius: "9999px" }
                      : { x: -4, y: -4, width: "5px", height: "5px", borderRadius: "1.5px" }
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="absolute bg-current"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { x: 0, y: 0, width: "2px", height: "16px", borderRadius: "9999px" }
                      : { x: 4, y: -4, width: "5px", height: "5px", borderRadius: "1.5px" }
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="absolute bg-current"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { x: 0, y: 0, opacity: 0, scale: 0 }
                      : { x: -4, y: 4, opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.18 }}
                  className="absolute w-[5px] h-[5px] rounded-[1.5px] bg-current"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { x: 0, y: 0, opacity: 0, scale: 0 }
                      : { x: 4, y: 4, opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.18 }}
                  className="absolute w-[5px] h-[5px] rounded-[1.5px] bg-current"
                />
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer / Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent="true"
            className="lg:hidden fixed inset-x-0 top-20 md:top-24 h-[calc(100dvh-5rem)] md:h-[calc(100dvh-6rem)] bg-[#FFF6F6]/98 backdrop-blur-2xl border-t border-[#103430]/15 z-[100] overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 flex flex-col justify-between shadow-2xl pointer-events-auto overscroll-contain touch-pan-y"
            style={{
              WebkitOverflowScrolling: "touch",
              overscrollBehavior: "contain",
            }}
          >
            <div className="flex flex-col space-y-4 max-w-md w-full mx-auto my-auto">
              {/* Navigation Links — Mobile TabSlide Design */}
              <LayoutGroup id="mobile-nav">
                <nav className="flex flex-col space-y-1.5 sm:space-y-2 relative">
                  {NAV_ITEMS.map((item, index) => {
                    const isActive = activeHref === item.href;
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.04 + index * 0.03,
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          aria-current={isActive ? "page" : undefined}
                          className={`group relative flex items-center justify-between py-2.5 sm:py-3 px-4 sm:px-5 rounded-2xl text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold transition-colors duration-200 z-10 overflow-hidden ${isActive
                            ? "text-white"
                            : "text-[#103430] hover:bg-[#103430]/8 hover:text-[#0b2421]"
                            }`}
                          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                        >
                          {/* Sliding Active Tab Background Pill & Left Accent Bar */}
                          {isActive && (
                            <>
                              <motion.span
                                layoutId="mobile-tabslide-bg"
                                className="absolute inset-0 rounded-2xl bg-[#103430] shadow-md shadow-[#103430]/20 -z-10"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 32,
                                }}
                              />
                              <motion.span
                                layoutId="mobile-tabslide-bar"
                                className="absolute left-2 top-2 bottom-2 w-1 rounded-full bg-white/75 pointer-events-none"
                                style={{
                                  boxShadow: "0 0 5px rgba(255,255,255,0.35)",
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 32,
                                }}
                              />
                            </>
                          )}
                          <span className={isActive ? "pl-2" : ""}>{item.name}</span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </LayoutGroup>

              {/* Direct Booking CTA inside mobile menu */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.32 }}
                className="pt-2"
              >
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold uppercase text-[#FFF6F6] bg-[#103430] hover:bg-[#0b2421] border border-[#103430] shadow-[0_4px_16px_rgba(16,52,48,0.35)] hover:shadow-[0_8px_24px_rgba(16,52,48,0.55)] active:scale-95 transition-all duration-300 text-xs tracking-[0.16em] overflow-hidden text-center cursor-pointer"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                >
                  <span
                    className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">BOOK YOUR STAY</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
