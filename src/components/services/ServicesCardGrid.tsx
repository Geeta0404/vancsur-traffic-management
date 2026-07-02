"use client";

import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/data/services";

export function ServicesCardGrid({ className }: { className: string }) {
  return (
    <div className={className}>
      {services.map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} />
      ))}
    </div>
  );
}
