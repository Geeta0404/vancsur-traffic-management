"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServicesCardGrid } from "@/components/services/ServicesCardGrid";

export function ServicesGrid() {
  return (
    <section className="section-pad bg-muted/40">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <SectionHeading
            eyebrow="What We Do"
            title="Our Traffic Management Services"
            description="Certified crews and compliant plans for every stage of your project, from planning through emergency response."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all services
            <ArrowUpRight className="size-4" />
          </Link>
        </motion.div>

        <ServicesCardGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>
  );
}
