import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { AboutPreview } from "@/components/home/AboutPreview";

export const metadata: Metadata = {
  title: "Traffic Control & Flagging Services — Surrey & Langley | Vancsur",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <WhyChooseUs />
      <ServicesGrid />
    </>
  );
}
