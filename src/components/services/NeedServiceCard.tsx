"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function NeedServiceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="bg-secondary p-6 text-secondary-foreground"
    >
      <h2 className="text-lg font-bold">Need This Service?</h2>
      <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/70">
        Reach out for a fast, no-obligation quote tailored to your project.
      </p>
      <div className="mt-5 space-y-3">
        <a
          href={siteConfig.phone.primaryHref}
          className="flex items-center gap-3 bg-secondary-foreground/10 px-3 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Phone className="size-4 shrink-0 text-primary" />
          {siteConfig.phone.primary}
        </a>
        <a
          href={`mailto:${siteConfig.email.primary}`}
          className="flex items-center gap-3 bg-secondary-foreground/10 px-3 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Mail className="size-4 shrink-0 text-primary" />
          {siteConfig.email.primary}
        </a>
      </div>
      <Button asChild size="lg" className="mt-5 w-full">
        <Link href="/contact">
          Get a Quote
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </motion.div>
  );
}
