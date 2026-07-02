"use client";

import { motion, type Variants } from "framer-motion";
import { Users, LayoutList, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const strengths = [
  {
    icon: Users,
    title: "Experienced Team",
    description: "Certified traffic control supervisors and flaggers.",
  },
  {
    icon: LayoutList,
    title: "Comprehensive Services",
    description: "From lane closures to event traffic coordination.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Strict adherence to WorkSafeBC and MOTI standards.",
  },
];

const headingFadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const textSlideUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] } },
};

const boxVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.09,
      delayChildren: i * 0.12 + 0.2,
    },
  }),
};

const itemFadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

export function CoreStrengths() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-24">
      {/* decorative chevron watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-16 flex flex-col gap-3 opacity-[0.08]"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} width="220" height="60" viewBox="0 0 220 60" fill="none">
            <path d="M0 0L60 30L0 60" stroke="currentColor" strokeWidth="18" />
            <path d="M80 0L140 30L80 60" stroke="currentColor" strokeWidth="18" />
            <path d="M160 0L220 30L160 60" stroke="currentColor" strokeWidth="18" />
          </svg>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={headingFadeUp}
            className="text-3xl leading-tight font-black tracking-tight uppercase text-balance md:text-4xl"
          >
            Why Choose Us
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={textSlideUp}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 md:text-base"
          >
            We combine experience, professionalism, and a strong commitment to safety to deliver
            dependable traffic management solutions. Our certified team ensures every project runs
            smoothly, meets regulatory standards, and minimizes disruption while keeping workers,
            motorists, and pedestrians protected at all times.
          </motion.p>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
          {strengths.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={boxVariants}
              whileHover={{ y: -8 }}
              className={cn(
                "group flex min-h-[280px] flex-col items-center border-2 border-primary bg-secondary p-7 pt-10 text-center text-secondary-foreground transition-colors duration-300 hover:border-secondary-foreground hover:bg-secondary/90",
                i === 1 && "lg:-translate-y-10",
              )}
            >
              <motion.div
                variants={itemFadeUp}
                className="flex size-16 shrink-0 items-center justify-center bg-primary/15 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary"
              >
                <Icon
                  className="size-8 text-primary transition-colors duration-300 group-hover:text-primary-foreground"
                  strokeWidth={1.75}
                />
              </motion.div>
              <motion.h3
                variants={itemFadeUp}
                className="mt-5 text-sm font-bold tracking-wide uppercase text-balance"
              >
                {title}
              </motion.h3>
              <motion.p
                variants={itemFadeUp}
                className="mt-3 text-xs leading-relaxed text-secondary-foreground/65"
              >
                {description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
