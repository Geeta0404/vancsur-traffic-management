import type { Metadata } from "next";
import type { ComponentType, ReactNode } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get a fast, no-obligation quote from Vancsur Traffic Management. Call, WhatsApp, or send us your project details.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Feel Free to Write Us Anytime"
        description="Professional and reliable traffic management services tailored to local road and construction projects."
        breadcrumb="Contact"
        image={images.contactSide}
      />

      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <ContactInfoCard icon={Phone} title="Call Us">
              <a href={siteConfig.phone.primaryHref} className="block hover:text-primary">
                {siteConfig.phone.primary}
              </a>
              <a href={siteConfig.phone.secondaryHref} className="block hover:text-primary">
                {siteConfig.phone.secondary}
              </a>
            </ContactInfoCard>

            <ContactInfoCard icon={MessageCircle} title="WhatsApp">
              <a href={siteConfig.whatsapp.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                Chat with us instantly
              </a>
            </ContactInfoCard>

            <ContactInfoCard icon={Mail} title="Email">
              <a href={`mailto:${siteConfig.email.primary}`} className="block hover:text-primary">
                {siteConfig.email.primary}
              </a>
              <a href={`mailto:${siteConfig.email.secondary}`} className="block hover:text-primary">
                {siteConfig.email.secondary}
              </a>
            </ContactInfoCard>

            <ContactInfoCard icon={MapPin} title="Our Offices">
              {siteConfig.addresses.map((address) => (
                <p key={address.label}>{address.line}</p>
              ))}
            </ContactInfoCard>

            <ContactInfoCard icon={Clock} title="Availability">
              <p>24/7 Emergency Response available</p>
            </ContactInfoCard>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm lg:col-span-3">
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
    </>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" />
      </div>
      <div className="text-sm leading-relaxed text-muted-foreground">
        <p className="mb-1 font-semibold text-card-foreground">{title}</p>
        {children}
      </div>
    </div>
  );
}
