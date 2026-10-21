"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Slide {
  src: string;
  alt: string;
  caption: string;
  animationClass: string;
}

const SLIDES: Slide[] = [
  {
    src: "/images/doctor-consultation-v2.jpg",
    alt: "Kenyan physician providing compassionate outpatient consultation to patient",
    caption: "Compassionate Out-Patient Clinical Care",
    animationClass: "animate-kenburns-1",
  },
  {
    src: "/images/inpatient-ward-v2.jpg",
    alt: "Modern in-patient clinical ward with bedside vitals monitor and caring nurse",
    caption: "24/7 Monitored In-Patient Admission",
    animationClass: "animate-kenburns-2",
  },
  {
    src: "/images/maternity-infant-v2.jpg",
    alt: "Safe hospital maternity delivery suite with caring midwife and mother",
    caption: "Safe Maternity & Dedicated Mother-Baby Care",
    animationClass: "animate-kenburns-3",
  },
  {
    src: "/images/ultrasound-machine-v2.jpg",
    alt: "Clinical sonographer operating color Doppler ultrasound machine",
    caption: "High-Resolution Diagnostic Ultrasound Suite",
    animationClass: "animate-kenburns-1",
  },
  {
    src: "/images/lab-scientist-v2.jpg",
    alt: "Medical laboratory scientist operating automated blood analyzer and microscope",
    caption: "State-of-the-Art Diagnostic Medical Laboratory",
    animationClass: "animate-kenburns-2",
  },
  {
    src: "/images/pediatrician-child-v2.jpg",
    alt: "Pediatrician examining infant in maternal and child health clinic",
    caption: "Maternal & Child Health (MCH/ANC)",
    animationClass: "animate-kenburns-3",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Clinical Facilities and Healthcare Team Slideshow"
    >
      {/* Slides with Ken Burns solomotion zoom & smooth crossfade */}
      {SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1200 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
            aria-hidden={!isActive}
          >
            <div
              className={`relative h-full w-full transform-gpu ${
                isActive ? slide.animationClass : "scale-100"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        );
      })}

      {/* Deep blue cinematic gradient overlay to ensure WCAG AAA text legibility */}
      <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#071629]/95 via-[#0c284e]/85 to-[#071629]/65" />
      <div className="bg-cross-pattern pointer-events-none absolute inset-0 z-20 opacity-15" />

      {/* Slide Navigation Indicators & Live Facility Caption */}
      <div className="container-page absolute inset-x-0 bottom-6 z-30 hidden items-center justify-between sm:flex">
        {/* Current facility badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-black/35 px-4 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md border border-white/10">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{SLIDES[current].caption}</span>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-md border border-white/10">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setCurrent(idx)}
              className={`group relative h-2 rounded-full transition-all duration-300 ${
                idx === current ? "w-8 bg-emerald-400" : "w-2 bg-white/40 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
            >
              <span className="sr-only">{slide.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
