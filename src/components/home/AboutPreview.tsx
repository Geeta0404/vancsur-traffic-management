import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { ImageStack } from "@/components/shared/ImageStack";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";

const highlights = siteConfig.whyChooseUs.slice(0, 5).map((item) => item.title);

export function AboutPreview() {
  return (
    <section className="section-pad relative overflow-hidden bg-background pb-24 md:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <ImageStack
          mainSrc="/images/about-vancsur.jpg"
          mainAlt="Vancsur Traffic Management crew on site"
          secondarySrc={images.aboutSecondary.src}
          secondaryAlt={images.aboutSecondary.alt}
          className="lg:order-1"
          priority
        />

        <div>
          <SectionHeading eyebrow="Get to Know Us" title="About Vancsur Traffic Management" />
          <p className="mt-6 text-balance leading-relaxed text-muted-foreground">
            Vancsur Traffic Management was built on a straightforward commitment: keep road crews,
            drivers, and pedestrians safe while getting projects done right. We work alongside
            construction firms, municipalities, and private clients as a dependable partner,
            holding every job site to strict safety standards without slowing your schedule down.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlights.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 bg-secondary p-4 text-sm font-medium text-secondary-foreground"
              >
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="h-13 px-8 text-base">
              <Link href="/about">
                More About Us
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-13 px-8 text-base">
              <a href={siteConfig.phone.primaryHref}>
                <Phone className="size-4" />
                Call Us
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* bottom wave transition into next section, matching the Hero's curve */}
      <svg
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-12 w-full text-primary md:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z"
        />
      </svg>
    </section>
  );
}
