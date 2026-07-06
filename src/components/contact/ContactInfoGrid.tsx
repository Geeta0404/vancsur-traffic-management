"use client";

import type { ComponentType, ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const cardVariants: Variants = {
  hidden: { opacity: 0, x: -48 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ContactInfoGrid() {
  const cards: {
    icon: ComponentType<{ className?: string }>;
    title: string;
    content: ReactNode;
    highlight?: boolean;
  }[] = [
    {
      icon: MessageCircle,
      title: "WhatsApp — Fastest Way to Get a Quote",
      highlight: true,
      content: (
        <>
          <p>Send us your traffic management plan or a site photo and we&apos;ll turn a quote around fast.</p>
          <a
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-semibold text-primary hover:underline"
          >
            Chat with us on WhatsApp
          </a>
        </>
      ),
    },
    {
      icon: Phone,
      title: "Call Us",
      content: (
        <>
          <p className="text-xs font-semibold text-primary">{siteConfig.phone.primaryLabel}</p>
          <a href={siteConfig.phone.primaryHref} className="block hover:text-primary">
            {siteConfig.phone.primary}
          </a>
          <p className="mt-2 text-xs font-semibold text-secondary-foreground/50">
            {siteConfig.phone.secondaryLabel}
          </p>
          <a href={siteConfig.phone.secondaryHref} className="block hover:text-primary">
            {siteConfig.phone.secondary}
          </a>
        </>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <>
          <p className="text-xs font-semibold text-primary">{siteConfig.email.primaryLabel}</p>
          <a href={`mailto:${siteConfig.email.primary}`} className="block hover:text-primary">
            {siteConfig.email.primary}
          </a>
          <p className="mt-2 text-xs font-semibold text-secondary-foreground/50">
            {siteConfig.email.secondaryLabel}
          </p>
          <a href={`mailto:${siteConfig.email.secondary}`} className="block hover:text-primary">
            {siteConfig.email.secondary}
          </a>
        </>
      ),
    },
    {
      icon: MapPin,
      title: "Our Locations",
      content: siteConfig.addresses.map((address) => (
        <p key={address.label} className="mb-2 last:mb-0">
          <span className="block text-xs font-semibold text-primary">{address.label}</span>
          {address.line}
        </p>
      )),
    },
    {
      icon: Clock,
      title: "Availability",
      content: <p>24/7 Emergency Response available</p>,
    },
  ];

  return (
    <div className="space-y-6 lg:col-span-2">
      {cards.map(({ icon: Icon, title, content, highlight }, i) => (
        <motion.div
          key={title}
          custom={i}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={cardVariants}
          className={cn(
            "flex items-start gap-4 p-5",
            highlight
              ? "border-2 border-primary bg-primary/10 text-foreground"
              : "bg-secondary text-secondary-foreground"
          )}
        >
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center",
              highlight ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary"
            )}
          >
            <Icon className="size-5" />
          </div>
          <div className={cn("text-sm leading-relaxed", highlight ? "text-foreground/80" : "text-secondary-foreground/70")}>
            <p className={cn("mb-1 font-semibold", highlight ? "text-foreground" : "text-secondary-foreground")}>{title}</p>
            {content}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
