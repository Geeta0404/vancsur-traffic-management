"use client";

import { motion, type Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const itemVariants: Variants = {
  hidden: (i: number) => ({ opacity: 0, x: i % 2 === 0 ? -40 : 40 }),
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ServiceBullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {bullets.map((bullet, i) => (
        <motion.li
          key={bullet}
          custom={i}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={itemVariants}
          className="flex items-center gap-3 bg-secondary p-4 text-sm font-medium text-secondary-foreground"
        >
          <CheckCircle2 className="size-5 shrink-0 text-primary" />
          {bullet}
        </motion.li>
      ))}
    </ul>
  );
}
