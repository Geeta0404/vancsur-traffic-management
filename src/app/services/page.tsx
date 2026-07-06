import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { ServicesCardGrid } from "@/components/services/ServicesCardGrid";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Traffic Control Persons, Lane Closure Technicians, Traffic Management Plans, Special Events, 24/7 Emergency Response, and Equipment Rental & Sales.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="What We Do"
        title="Our Traffic Management Services"
        description="Certified crews and compliant plans for every stage of your project — from planning through emergency response."
        breadcrumb="Services"
        image={images.whyChooseUs}
      />

      <section className="section-pad bg-background">
        <ServicesCardGrid className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3" />
      </section>
    </>
  );
}
