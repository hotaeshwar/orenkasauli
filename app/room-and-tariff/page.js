"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  ArrowUpRight,
  Sparkles,
  Coffee,
  Maximize2,
  Bed,
  Wind,
  Mountain,
  Armchair,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const BOOKING_URL =
  "https://letsbook.me/booking/orenkasauli?checkin=2026-10-26&checkout=2026-10-27&adults=2&children=0";

const TYPEWRITER_TEXT = "Room & Tariff";
const FACILITIES_HEADING = "Room Facilities";

const ROOM_FACILITIES = [
  {
    text: "285 Sqft. of interior space",
    icon: Maximize2,
  },
  {
    text: "King Size Bed (6ft x 6.5ft)",
    icon: Bed,
  },
  {
    text: "Large size Balcony to Valley View (11ft x 7.5ft)",
    icon: Mountain,
  },
  {
    text: "Centrally Hot & Cold AC providing well maintained room temperatures",
    icon: Wind,
  },
  {
    text: "Mini Fridge",
    icon: ShieldCheck,
  },
  {
    text: "Tea & Coffee Station",
    icon: Coffee,
  },
  {
    text: "Comfortable 2 seated sofa with 2 chairs",
    icon: Armchair,
  },
  {
    text: "Well Equipped & Hygienically maintained Bathrooms with modern amenities and toiletries.",
    icon: Sparkles,
  },
];

const GALLERY_IMAGES = [
  {
    id: "g2",
    src: "/images/gallery/gallery2.jpg",
    alt: "Luxury Room Interiors at OREN Kasauli",
    label: "Sophisticated Comfort",
  },
  {
    id: "g4",
    src: "/images/gallery/gallery4.jpg",
    alt: "Panoramic Himalayan Valley View from OREN Kasauli",
    label: "Valley Panoramas",
  },
  {
    id: "g5",
    src: "/images/gallery/gallery5.jpg",
    alt: "Pine Forests and Scenic Mountain Scenery",
    label: "Tranquil Surroundings",
  },
  {
    id: "g6",
    src: "/images/gallery/gallery6.jpg",
    alt: "Scenic Valley Balcony Horizon",
    label: "Balcony Horizons",
  },
  {
    id: "g1",
    src: "/images/gallery/gallery1.jpg",
    alt: "Warm Wooden Architecture and Cozy Living",
    label: "Warm Wooden Ambiance",
  },
];

function GalleryAutoCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(5);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const touchStartXRef = useRef(null);

  // 3 duplicate sets of 5 images = 15 images
  // Index 5 is the first image of the middle set.
  const extendedItems = [...GALLERY_IMAGES, ...GALLERY_IMAGES, ...GALLERY_IMAGES];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // When currentIndex reaches 10, after 700ms transition finishes,
  // silently snap back to index 5 with transition: none so the loop is 100% infinite and seamless.
  useEffect(() => {
    if (currentIndex >= 10) {
      const snapTimer = setTimeout(() => {
        setWithTransition(false);
        setCurrentIndex(5);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWithTransition(true);
          });
        });
      }, 700);
      return () => clearTimeout(snapTimer);
    } else if (currentIndex < 5) {
      const snapTimer = setTimeout(() => {
        setWithTransition(false);
        setCurrentIndex(currentIndex + 5);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWithTransition(true);
          });
        });
      }, 700);
      return () => clearTimeout(snapTimer);
    }
  }, [currentIndex]);

  // Autoplay timer advances every 3.2 seconds
  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;

    const interval = setInterval(() => {
      setWithTransition(true);
      setCurrentIndex((prev) => prev + 1);
    }, 3200);

    return () => clearInterval(interval);
  }, [shouldReduceMotion, isPaused]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    setIsPaused(false);
    if (touchStartXRef.current !== null) {
      const deltaX = touchStartXRef.current - e.changedTouches[0].clientX;
      if (deltaX > 40) {
        setWithTransition(true);
        setCurrentIndex((prev) => prev + 1);
      } else if (deltaX < -40) {
        setWithTransition(true);
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
      touchStartXRef.current = null;
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden select-none py-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onMouseDown={() => setIsPaused(true)}
      onMouseUp={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex will-change-transform"
        style={{
          transform: `translateX(-${(currentIndex * 100) / visibleCount}%)`,
          transition: withTransition
            ? "transform 700ms cubic-bezier(0.25, 1, 0.5, 1)"
            : "none",
        }}
      >
        {extendedItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex-shrink-0 px-2 sm:px-3 flex justify-center"
            style={{ width: `${100 / visibleCount}%` }}
          >
            <div
              className="group relative w-full aspect-[16/10] min-h-[190px] sm:min-h-[220px] rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:border-[#c59737]/60 transition-all duration-500"
              style={{ position: "relative", minHeight: "190px" }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


const ROOMS_TARIFF_DATA = [
  {
    id: "attic-room",
    title: "ATTIC ROOM SMALL IN SIZE AND HEIGHT WITH VIEW",
    totalRooms: 6,
    description:
      "These all-wooden rooms offer an elevated stay with pleasing mountain views. Positioned higher for a more immersive experience A cosy choice for guests who enjoy warmth, privacy, and a classic hillside ambience.",
    image: "/images/rooms/atticroom.png",
    alt: "Attic Room with Hillside View at OREN Kasauli",
    amenities: [
      "Approx. 225 sq.ft.",
      "Queen Size Bed",
      "Hill / Surrounding Views",
      "Modern Bathroom",
      "Fully wooden interiors",
      "Hot & cold air conditioning",
      "Tea & coffee station",
      "Mini bar",
      "42 inch screen",
      "Electronic safe",
    ],
  },
  {
    id: "superior-attic-balcony",
    title: "SUPERIOR ATTIC WITH BALCONY",
    totalRooms: 5,
    description:
      "Valley-facing, all-wooden rooms with private balconies that open to uninterrupted views of the hills. Positioned higher for a more immersive experience, these rooms offer enhanced space, natural light, warmth and privacy—ideal for guests seeking elevated comfort with scenic serenity.",
    image: "/images/rooms/superatticroom.png",
    alt: "Superior Attic Room with Private Balcony",
    amenities: [
      "Approx. 285 sq.ft",
      "King / Queen Size Bed",
      "Private balcony with Valley View",
      "Modern Bathroom",
      "Hot & cold air conditioning",
      "Minibar",
      "Tea & coffee station",
      "Electronic safe",
      "42 inch smart screen",
      "Hairdryer & premium toiletries",
    ],
  },
  {
    id: "superior-balcony",
    title: "SUPERIOR WITH BALCONY",
    totalRooms: 20,
    description:
      "Well-appointed rooms with balconies overlooking the valley, designed for relaxed and comfortable stays. Ideal for guests seeking spacious interiors, natural views, and everyday luxury.",
    image: "/images/rooms/superiorroom.png",
    alt: "Superior Room with Valley Overlook Balcony",
    amenities: [
      "Approx. 285 sq.ft.",
      "King / Queen Size Bed",
      "Private balcony with Valley View",
      "Modern Bathroom",
      "Hot & cold air conditioning",
      "Minibar",
      "Tea & coffee station",
      "Electronic safe",
      "42 inch smart screen",
      "Hairdryer & premium toiletries",
    ],
  },
  {
    id: "superior-jacuzzi",
    title: "SUPERIOR WITH JACUZZI/BATHTUB AND BALCONY",
    totalRooms: 4,
    description:
      "Valley-facing rooms featuring private balconies and a hot tub for two. Select rooms offer outdoor hot tubs on the balcony with complete privacy, while others feature indoor hot tub, all with hot and cold water.",
    image: "/images/rooms/jacuzziroom.png",
    alt: "Superior Room with Jacuzzi and Bathtub",
    amenities: [
      "Approx. 350 sq.ft.",
      "King Size Bed",
      "Balcony with Valley View",
      "Modern Bathroom",
      "Indoor / Outdoor hot tub",
      "Full privacy for outdoor hot tub",
      "Hot tub suitable for two adults",
      "Hot & cold Air conditioning",
      "Minibar",
      "Tea/coffee station",
      "Premium bathroom amenities",
    ],
  },
  {
    id: "superior-pool",
    title: "SUPERIOR WITH INFINITY PLUNGE POOL AND BALCONY",
    totalRooms: 2,
    description:
      "Exclusive valley-facing rooms with a private outdoor infinity plunge pool on the balcony. Specially designed for couples, the pool offers full privacy with both hot and cold water options.",
    image: "/images/rooms/poolroom.png",
    alt: "Superior Room with Private Infinity Plunge Pool",
    amenities: [
      "Approx. 250 sq. ft.",
      "King / Queen size bed",
      "Balcony with valley view",
      "Private infinity plunge pool (hot & cold)",
      "Complete privacy for the pool",
      "Modern bathroom",
      "Ideal for couples",
      "Mini bar",
      "42-inch smart TV",
      "Tea & coffee station",
      "Electronic safe",
      "Premium bathroom amenities",
    ],
  },
  {
    id: "family-suite",
    title: "FAMILY SUITE WITH BALCONY & LIVING AREA",
    totalRooms: 1,
    description:
      "A spacious suite featuring one bedroom with a balcony, a separate living area with sofa-cum-bed, and two washrooms. Designed for a family, it includes a hot tub, dedicated kids’ washroom, and ample space for a comfortable shared stay.",
    image: "/images/rooms/familysuite.png",
    alt: "Family Suite with Private Balcony and Living Area",
    amenities: [
      "Approx. 550 sq. ft.",
      "Master bedroom + Living room with sofa-cum-bed",
      "Private balcony with Himalayan views",
      "2 washrooms with hot tub",
      "Dedicated kids' washroom",
      "Hot & cold air conditioning",
      "Minibar & Tea/coffee station",
      "43-inch smart LED TV",
      "Electronic safe",
      "Ample wardrobe space",
    ],
  },
  {
    id: "club-room",
    title: "OREN CLUB ROOM WITH PRIVATE POOL",
    totalRooms: 1,
    description:
      "A private celebration suite featuring a personal pool and an exclusive entertainment zone designed for social gatherings. Ideal for intimate celebrations, this room comfortably hosts up to 20 guests, with hot and cold pool options.",
    image: "/images/rooms/clubroom.png",
    alt: "OREN Club Room Celebration Suite with Pool",
    amenities: [
      "Approx. 650 sq. ft.",
      "Private celebration pool (hot & cold water)",
      "Exclusive entertainment & dining lounge",
      "Hosts up to 20 guests comfortably",
      "King Size Bed & luxury seating",
      "55-inch smart LED entertainment system",
      "Private scenic balcony",
      "Fully stocked minibar & beverage station",
      "Designer bathroom with luxury fittings",
      "Electronic safe & customized services",
    ],
  },
  {
    id: "presidential-suite",
    title: "PRESIDENTIAL SUITE WITH BALCONY & KITCHENETTE",
    totalRooms: 1,
    description:
      "An expansive luxury suite with one bedroom, a separate living room with sofa-cum-bed, two private balconies, and two washrooms with a hot tub and bath options. Completed with a thoughtfully designed compact kitchenette, it offers elevated comfort for extended and premium stays.",
    image: "/images/rooms/presidentialsuite.png",
    alt: "Presidential Suite with Private Balconies and Kitchenette",
    amenities: [
      "Approx. 750 sq. ft.",
      "1 King Bedroom + Separate Living room",
      "2 Private balconies with panoramic valley views",
      "Thoughtfully designed compact kitchenette",
      "2 Washrooms with hot tub & bath options",
      "Hot & cold climate control",
      "2x 50-inch smart TVs",
      "Premium minibar & espresso coffee station",
      "In-room safe & dedicated dining table",
      "Luxury toiletries & bathrobes",
    ],
  },
];

export default function RoomAndTariffPage() {
  const shouldReduceMotion = useReducedMotion();

  // Typewriter effect that writes and erases "Luxurious Rooms" properly on loop
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    if (!isDeleting) {
      if (charIndex < TYPEWRITER_TEXT.length) {
        // Typing forward
        timer = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 85);
      } else {
        // Hold on full phrase for 2.4s
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2400);
      }
    } else {
      if (charIndex > 0) {
        // Erasing backward
        timer = setTimeout(() => {
          setCharIndex((prev) => prev - 1);
        }, 45);
      } else {
        // Pause briefly before typing again
        timer = setTimeout(() => {
          setIsDeleting(false);
        }, 400);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting]);

  const currentHeadingText = TYPEWRITER_TEXT.slice(0, charIndex);

  // Typewriter effect that writes and erases "Room Facilities" on loop
  const [facilitiesCharIndex, setFacilitiesCharIndex] = useState(0);
  const [isFacilitiesDeleting, setIsFacilitiesDeleting] = useState(false);

  useEffect(() => {
    let timer;
    if (!isFacilitiesDeleting) {
      if (facilitiesCharIndex < FACILITIES_HEADING.length) {
        timer = setTimeout(() => {
          setFacilitiesCharIndex((prev) => prev + 1);
        }, 95);
      } else {
        timer = setTimeout(() => {
          setIsFacilitiesDeleting(true);
        }, 2400);
      }
    } else {
      if (facilitiesCharIndex > 0) {
        timer = setTimeout(() => {
          setFacilitiesCharIndex((prev) => prev - 1);
        }, 50);
      } else {
        timer = setTimeout(() => {
          setIsFacilitiesDeleting(false);
        }, 400);
      }
    }
    return () => clearTimeout(timer);
  }, [facilitiesCharIndex, isFacilitiesDeleting]);

  const currentFacilitiesHeading = FACILITIES_HEADING.slice(0, facilitiesCharIndex);
  const ghostFacilitiesRemainder = FACILITIES_HEADING.slice(facilitiesCharIndex);

  return (
    <div className="relative min-h-screen w-full bg-[#cd9932] text-[#ffffff] overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar />

      {/* Sleek, Compact Top Hero Banner with Background Image (room.jpg) — Dark Elegant Scrim */}
      <section className="relative min-h-[200px] sm:min-h-[220px] md:min-h-[250px] flex items-center justify-center pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-10 px-4 overflow-hidden border-b border-[#ffffff]/25 bg-black">
        {/* Background room.jpg with Ambient Dark Overlay */}
        <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none" aria-hidden="true">
          <Image
            src="/images/room.jpg"
            alt="OREN Kasauli Luxurious Rooms"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          {/* Elegant Dark Vignette Scrim — keeps room photo rich and gives white navbar links & banner text crisp contrast */}
          <div className="absolute inset-0 bg-black/50 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 pointer-events-none" />
        </div>

        {/* Hero Content */}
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

      {/* Main Ladder-Type Cardless Showcase Section */}
      <section className="relative w-full bg-[#cd9932] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 xl:px-12 overflow-hidden">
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

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Rooms & Suites Narrative Story — Below Header without Capsule, Green Text in Span */}
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20 px-4">
            <span
              className="block text-[#ffffff] text-sm sm:text-base md:text-lg font-medium leading-relaxed tracking-wide text-center"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              Every stay has its own story. Choose from thoughtfully designed rooms and suites, each offering comfort and a beautiful connection with the surrounding hills. From cosy attic rooms and valley-facing balconies to private jacuzzis and plunge pool experiences, discover a room that suits the way you want to unwind.
            </span>
            <div className="w-16 h-[2px] bg-[#ffffff] mx-auto mt-6 rounded-full" aria-hidden="true" />
          </div>
          {/* 8 Rooms in a Proper Cardless Ladder Layout (Alternating Staggered Steps) */}
          <div className="space-y-16 sm:space-y-24 md:space-y-32 lg:space-y-40">
            {ROOMS_TARIFF_DATA.map((room, index) => {
              const isEven = index % 2 === 1;

              return (
                <div
                  key={room.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center"
                >
                  {/* Text & Amenities Column (Appears Slowly on Scroll / Refresh) */}
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 1.2,
                      delay: shouldReduceMotion ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`lg:col-span-6 xl:col-span-6 flex flex-col items-start ${isEven
                      ? "order-2 lg:order-2 lg:col-start-7 xl:col-start-7 lg:pl-2 xl:pl-6"
                      : "order-2 lg:order-1 lg:pr-2 xl:pr-6"
                      }`}
                  >
                    {/* Room Title in Pure Editorial Typography (Cardless) */}
                    <h2
                      className="font-serif text-[#ffffff] text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-medium tracking-wide leading-tight mb-2 uppercase break-words"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    >
                      {room.title}
                    </h2>

                    {/* Total Rooms Count in High-Contrast Spruce Green */}
                    <div
                      className="text-sm sm:text-base font-semibold text-[#ffffff] tracking-wide mb-3 sm:mb-4"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      Total Rooms: {room.totalRooms}
                    </div>

                    {/* Description Paragraph */}
                    <p
                      className="text-xs sm:text-sm md:text-[15px] text-[#ffffff]/85 leading-relaxed font-normal tracking-wide mb-5 sm:mb-6"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      {room.description}
                    </p>

                    {/* Key Amenities Title */}
                    <h3
                      className="text-sm sm:text-base md:text-lg font-medium text-[#ffffff] mb-3 tracking-tight"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      Key Amenities:
                    </h3>

                    {/* Amenities Checklist with Gold Checkmark Circles */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-2.5 w-full mb-6 sm:mb-8">
                      {room.amenities.map((amenity, aIdx) => (
                        <div
                          key={aIdx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-[#ffffff]/85"
                          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                        >
                          <span
                            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#ffffff] text-white flex items-center justify-center flex-shrink-0 shadow-sm"
                            aria-hidden="true"
                          >
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                          </span>
                          <span className="leading-snug">{amenity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Book Your Room Now CTA Button */}
                    <div className="w-full sm:w-auto">
                      <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase whitespace-nowrap text-[#b88524] bg-[#ffffff] hover:bg-white/90 border border-[#ffffff] shadow-[0_4px_16px_rgba(255,255,255,0.35)] hover:shadow-[0_8px_24px_rgba(255,255,255,0.55)] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-95 transition-all duration-300 px-7 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm tracking-[0.14em] cursor-pointer select-none w-full sm:w-auto text-center overflow-hidden"
                        style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                        aria-label={`Book ${room.title} (opens booking engine)`}
                      >
                        {/* Shimmer sweep effect */}
                        <span
                          className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                          aria-hidden="true"
                        />
                        <span className="relative z-10">BOOK YOUR ROOM NOW</span>
                        <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#b88524]" />
                      </a>
                    </div>
                  </motion.div>

                  {/* Floating Image: Cardless Architecture with Botanical Background (Appears Slowly) */}
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 1.25,
                      delay: shouldReduceMotion ? 0 : 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`lg:col-span-6 xl:col-span-6 w-full ${isEven
                      ? "order-1 lg:order-1 lg:col-start-1 xl:col-start-1"
                      : "order-1 lg:order-2"
                      }`}
                  >
                    <div className="relative group w-full">
                      {/* Delicate Botanical Watercolor Watermark Accent Layer */}
                      <div
                        className={`absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 w-44 sm:w-64 md:w-72 h-44 sm:h-64 md:h-72 pointer-events-none opacity-25 select-none transition-transform duration-1000 ease-out group-hover:scale-105 hidden sm:block ${isEven ? "-left-6 -bottom-6 sm:-left-8 sm:-bottom-8 right-auto" : ""
                          }`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 300 300"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-full h-full object-contain"
                        >
                          <circle
                            cx="150"
                            cy="150"
                            r="110"
                            stroke="#a87d24"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />
                          <path
                            d="M90 230C130 190 160 130 130 80C100 40 50 40 30 70C10 100 30 160 70 200"
                            stroke="#a87d24"
                            strokeWidth="2"
                          />
                          <path
                            d="M170 180C220 150 250 110 240 60C230 20 180 20 150 40"
                            stroke="#a87d24"
                            strokeWidth="1.5"
                          />
                          <circle cx="130" cy="110" r="8" fill="#a87d24" fillOpacity="0.3" />
                          <circle cx="180" cy="80" r="5" fill="#a87d24" fillOpacity="0.3" />
                        </svg>
                      </div>

                      {/* Cardless Floating Photograph with Soft Atmospheric Shadow */}
                      <div
                        className="relative w-full aspect-[16/10] sm:aspect-[16/10] min-h-[200px] sm:min-h-[240px] md:min-h-[280px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.08)] sm:shadow-[0_18px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)] transition-shadow duration-700 bg-neutral-200"
                        style={{ position: "relative", minHeight: "200px" }}
                      >
                        <Image
                          src={room.image}
                          alt={room.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
                        />

                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BEST SERVICES & ROOM FACILITIES WITH AUTOMATIC GALLERY CAROUSEL */}
      <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#cd9932] text-[#ffffff] overflow-hidden border-t border-[#ffffff]/25">
        {/* Ambient Resort Background with Darkened Soft Overlay */}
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

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center justify-center gap-2 sm:gap-3 mb-2.5 sm:mb-3">
              <span className="w-6 sm:w-10 h-[1.5px] bg-[#ffffff]" />
              <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.22em] text-[#ffffff] uppercase font-sans">
                BEST SERVICES FROM OREN KASAULI HOTEL
              </span>
              <span className="w-6 sm:w-10 h-[1.5px] bg-[#ffffff]" />
            </div>
            <h2
              className="font-serif text-[#ffffff] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-wide leading-tight select-none"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              <span className="sr-only">{FACILITIES_HEADING}</span>
              <span aria-hidden="true" className="inline relative">
                <span>{currentFacilitiesHeading}</span>
                <span className="inline-block w-0 relative align-middle">
                  <span className="absolute left-0.5 sm:left-1 top-1/2 -translate-y-1/2 w-[2px] sm:w-[3px] h-[0.8em] bg-[#ffffff] rounded-full animate-pulse" />
                </span>
                {ghostFacilitiesRemainder && (
                  <span className="opacity-0 select-none pointer-events-none">
                    {ghostFacilitiesRemainder}
                  </span>
                )}
              </span>
            </h2>
          </div>

          {/* 8 Facilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5 mb-14 sm:mb-16 md:mb-20 max-w-6xl mx-auto">
            {ROOM_FACILITIES.map((facility, idx) => {
              const IconComp = facility.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-4 sm:p-5 rounded-2xl bg-white/85 hover:bg-[#cd9932] border border-[#ffffff]/25 hover:border-[#ffffff]/30 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-3 sm:gap-3.5"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ffffff]/10 border border-[#ffffff]/20 flex items-center justify-center flex-shrink-0 text-[#ffffff] group-hover:scale-105 group-hover:bg-[#ffffff] group-hover:text-white transition-all duration-300">
                    <IconComp className="w-4 h-4 sm:w-5 sm:h-5 text-current" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#ffffff] text-xs sm:text-sm font-medium leading-relaxed">
                      {facility.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Automatic Gallery Carousel (no manual buttons) */}
          <div className="relative w-full">
            <GalleryAutoCarousel />
          </div>

          {/* Booking CTA */}
          <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto relative inline-flex items-center justify-center rounded-full font-semibold uppercase whitespace-nowrap text-[#b88524] bg-[#ffffff] hover:bg-white/90 border border-[#ffffff] shadow-[0_4px_20px_rgba(255,255,255,0.4)] hover:shadow-[0_8px_28px_rgba(255,255,255,0.6)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-95 transition-all duration-300 px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm tracking-[0.16em] text-center overflow-hidden cursor-pointer"
            >
              <span>BOOK YOUR STAY NOW</span>
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto relative inline-flex items-center justify-center rounded-full font-medium uppercase whitespace-nowrap text-[#ffffff] hover:text-white/85 bg-[#b88524]/90 hover:bg-[#cd9932] border border-[#ffffff]/25 shadow-sm transition-all duration-300 px-7 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.16em] text-center"
            >
              <span>BACK TO HOME</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
