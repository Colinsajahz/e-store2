"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/hero-slide-1.jpg",
    eyebrow: "NEW ARRIVALS",
    title: "Upgrade Your Tech",
    description: "Discover the latest technology and everyday essentials.",
    button: "Shop Now",
    href: "/shop",
  },
  {
    image: "/images/hero-slide-2.jpg",
    eyebrow: "EXCLUSIVE DEALS",
    title: "Technology Made Better",
    description: "Explore great products at competitive prices.",
    button: "Explore Deals",
    href: "/deals",
  },
  {
    image: "/images/hero-slide-3.jpg",
    eyebrow: "SHOP SMART",
    title: "Find Your Next Device",
    description: "Everything you need, all in one place.",
    button: "Discover More",
    href: "/shop",
  },
];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = slides[activeSlide];

  function previousSlide() {
    setActiveSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  }

  function nextSlide() {
    setActiveSlide((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  }

  return (
    <section className="group relative min-h-[280px] overflow-hidden rounded-md bg-gray-900 sm:min-h-[350px] lg:min-h-[410px]">
      <Image
        key={currentSlide.image}
        src={currentSlide.image}
        alt={currentSlide.title}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

      <div className="relative z-10 flex min-h-[280px] max-w-xl flex-col items-start justify-center px-6 py-10 text-white sm:min-h-[350px] sm:px-10 lg:min-h-[410px]">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-green-300">
          {currentSlide.eyebrow}
        </p>

        <h1 className="max-w-md text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          {currentSlide.title}
        </h1>

        <p className="mt-4 max-w-sm text-sm leading-6 text-gray-200">
          {currentSlide.description}
        </p>

        <Link
          href={currentSlide.href}
          className="mt-6 inline-flex rounded-md bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          {currentSlide.button}
        </Link>
      </div>

      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-900 opacity-0 transition hover:bg-white group-hover:opacity-100"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-900 opacity-0 transition hover:bg-white group-hover:opacity-100"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={`h-2 rounded-full transition-all ${
              activeSlide === index
                ? "w-7 bg-green-500"
                : "w-2 bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}