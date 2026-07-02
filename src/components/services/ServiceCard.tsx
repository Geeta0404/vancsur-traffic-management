"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data/services";

const MotionLink = motion.create(Link);

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: (i % 3) * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <MotionLink
      href={`/services/${service.slug}`}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
      className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-2xl"
    >
      <Image
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes="(min-width: 1024px) 420px, 90vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />

      {/* base scrim for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-secondary/10 transition-opacity duration-300" />
      {/* orange tint that fades in on hover */}
      <div className="absolute inset-0 bg-primary/0 opacity-0 transition-opacity duration-300 group-hover:bg-primary/60 group-hover:opacity-100" />

      <div className="relative mx-6 mt-6 mb-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-110">
        <Icon className="size-6" />
      </div>

      <div className="relative p-6 pt-0">
        <h3 className="text-lg font-bold text-white drop-shadow-sm">{service.title}</h3>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="mt-2 text-sm leading-relaxed text-white/90">{service.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
              Learn more
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </MotionLink>
  );
}
