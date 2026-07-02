import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageStack } from "@/components/shared/ImageStack";
import { CoreStrengths } from "@/components/about/CoreStrengths";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vancsur Traffic Management — a certified, WorkSafeBC-compliant traffic control company serving Surrey, Langley, and the Lower Mainland.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Vancsur"
        title="Your Trusted Partner in Traffic Control"
        description="Delivering safer roads and smarter traffic solutions with precision, reliability, and safety."
        breadcrumb="About"
        image={images.aboutTeam}
      />

      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who We Are" title="Safe, Reliable, Fully Compliant" />
            <p className="mt-6 text-balance leading-relaxed text-muted-foreground">
              At Vancsur Traffic Management, we specialize in delivering safe, reliable, and fully
              compliant traffic control solutions for construction, maintenance, and infrastructure
              projects. Our team works closely with contractors, municipalities, and private clients
              to deliver dependable and cost-effective solutions.
            </p>
            <p className="mt-4 text-balance leading-relaxed text-muted-foreground">
              Our focus is simple — safety, efficiency, and professionalism. Whether it&apos;s a
              small road project or a large highway operation, Vancsur Traffic Management is your
              trusted partner for dependable traffic control services.
            </p>
            <blockquote className="mt-8 rounded-2xl border-l-4 border-primary bg-muted/60 p-6 text-lg font-medium text-foreground">
              &ldquo;Delivering safer roads and smarter traffic solutions with precision,
              reliability, and safety.&rdquo;
            </blockquote>
          </div>

          <ImageStack
            mainSrc={images.aboutTeam.src}
            mainAlt={images.aboutTeam.alt}
            secondarySrc={images.aboutSecondary.src}
            secondaryAlt={images.aboutSecondary.alt}
          />
        </div>
      </section>

      <CoreStrengths />
    </>
  );
}
