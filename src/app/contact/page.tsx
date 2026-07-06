import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfoGrid } from "@/components/contact/ContactInfoGrid";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get a fast, no-obligation quote from Vancsur Traffic Management. Call, WhatsApp, or send us your project details.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Reach Out for a Fast, No-Obligation Quote"
        description="Professional and reliable traffic management services tailored to local road and construction projects."
        breadcrumb="Contact"
        image={images.contactSide}
      />

      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">
          <ContactInfoGrid />

          <div className="border border-border bg-card p-8 shadow-sm lg:col-span-3">
            <h2 className="text-2xl text-card-foreground">Send Us a Message</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us about your project and we&apos;ll respond promptly with a quote.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>

      </section>

      <div className="mt-12">
        <iframe
          src="https://maps.google.com/maps?q=20211%2066%20Avenue%20Langley&t=m&z=10&output=embed&iwloc=near"
          title="20211 66 Avenue Langley"
          className="h-96 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </>
  );
}
