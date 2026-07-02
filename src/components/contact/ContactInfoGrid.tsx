"use client";

import type { ComponentType, ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const cardVariants: Variants = {
  hidden: { opacity: 0, x: -48 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ContactInfoGrid() {
  const cards: { icon: ComponentType<{ className?: string }>; title: string; content: ReactNode }[] = [
    {
      icon: Phone,
      title: "Call Us",
      content: (
        <>
          <a href={siteConfig.phone.primaryHref} className="block hover:text-primary">
            {siteConfig.phone.primary}
          </a>
          <a href={siteConfig.phone.secondaryHref} className="block hover:text-primary">
            {siteConfig.phone.secondary}
          </a>
        </>
      ),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: (
        <a href={siteConfig.whatsapp.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
          Chat with us instantly
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <>
          <a href={`mailto:${siteConfig.email.primary}`} className="block hover:text-primary">
            {siteConfig.email.primary}
          </a>
          <a href={`mailto:${siteConfig.email.secondary}`} className="block hover:text-primary">
            {siteConfig.email.secondary}
          </a>
        </>
      ),
    },
    {
      icon: MapPin,
      title: "Our Offices",
      content: siteConfig.addresses.map((address) => <p key={address.label}>{address.line}</p>),
    },
    {
      icon: Clock,
      title: "Availability",
      content: <p>24/7 Emergency Response available</p>,
    },
  ];

  return (
    <div className="space-y-6 lg:col-span-2">
      {cards.map(({ icon: Icon, title, content }, i) => (
        <motion.div
          key={title}
          custom={i}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={cardVariants}
          className="flex items-start gap-4 bg-secondary p-5 text-secondary-foreground"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary/15 text-primary">
            <Icon className="size-5" />
          </div>
          <div className="text-sm leading-relaxed text-secondary-foreground/70">
            <p className="mb-1 font-semibold text-secondary-foreground">{title}</p>
            {content}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
