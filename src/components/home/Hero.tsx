"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const slides = [
  { src: "/images/hero-vancouver.jpg", alt: "Vancouver skyline and waterfront" },
  images.heroFlagger,
  images.services["lane-closure-technician"],
  images.ctaBanner,
];

export function Hero() {
  const [index, setIndex] = useState(0);

  const goTo = (next: number) => setIndex((next + slides.length) % slides.length);

  return (
    <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-secondary text-secondary-foreground md:min-h-[720px]">
      {/* background image carousel */}
      <div aria-hidden="true" className="absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slides[index].src}
              alt={slides[index].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-secondary/45" />
      </div>

      {/* content */}
      <div className="relative mx-auto w-full max-w-5xl px-6 py-20 text-center md:py-28">
        <motion.span
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-secondary-foreground uppercase backdrop-blur-sm"
        >
          <ShieldCheck className="size-3.5 text-primary" />
          WorkSafeBC &amp; MOTI Compliant
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="text-2xl leading-[1.2] font-black tracking-tight text-secondary-foreground uppercase drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Delivering Safer Roads &amp;
          <br className="hidden md:block" /> Smarter Traffic Solutions
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.2}
          variants={fadeUp}
          className="mx-auto mt-7 max-w-2xl text-balance text-base leading-relaxed text-secondary-foreground/85 drop-shadow-sm md:text-lg"
        >
          Safe, reliable, and fully compliant traffic control solutions for construction,
          <br className="hidden md:block" /> maintenance, and infrastructure projects across
          British Columbia.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.3}
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="h-13 px-8 text-base font-bold tracking-wide uppercase">
            <Link href="/contact">
              Get a Quote
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 border-white/25 bg-transparent px-8 text-base font-bold tracking-wide text-secondary-foreground uppercase hover:bg-white/10 hover:text-secondary-foreground"
          >
            <a href={siteConfig.phone.primaryHref}>
              <Phone className="size-4" />
              {siteConfig.phone.primary}
            </a>
          </Button>
        </motion.div>
      </div>

      {/* slide arrows */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full p-2 text-secondary-foreground/70 transition hover:text-secondary-foreground md:left-6"
      >
        <ChevronLeft className="size-9" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full p-2 text-secondary-foreground/70 transition hover:text-secondary-foreground md:right-6"
      >
        <ChevronRight className="size-9" strokeWidth={1.5} />
      </button>

      {/* slide indicators */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-primary" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* bottom wave transition into next section */}
      <svg
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-12 w-full text-background md:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z"
        />
      </svg>
    </section>
  );
}
