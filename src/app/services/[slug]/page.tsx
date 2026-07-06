import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceBullets } from "@/components/services/ServiceBullets";
import { NeedServiceCard } from "@/components/services/NeedServiceCard";
import { Button } from "@/components/ui/button";
import { services, getServiceBySlug } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageBanner
        eyebrow="Service"
        title={service.title}
        breadcrumb={service.shortTitle}
        image={service.image}
      />

      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden shadow-xl">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 800px, 100vw"
                className="object-cover"
              />
            </div>

            <SectionHeading eyebrow="Overview" title="What This Service Covers" className="mb-6 max-w-none" />

            <div className="space-y-5">
              {service.body.map((paragraph, i) => (
                <p key={i} className="text-balance leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>

            <SectionHeading eyebrow="Why Choose Us" title="Key Benefits" className="mt-12 mb-6 max-w-none" />

            <ServiceBullets bullets={service.bullets} />

            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-13 px-8 text-base">
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 px-8 text-base">
                <a href={siteConfig.phone.primaryHref}>
                  <Phone className="size-4" />
                  {siteConfig.phone.primary}
                </a>
              </Button>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="border border-border bg-card p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide uppercase text-muted-foreground">
                Other Services
              </h2>
              <ul className="space-y-1">
                {otherServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                    >
                      <s.icon className="size-4 shrink-0 text-primary" />
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <NeedServiceCard />
          </aside>
        </div>
      </section>
    </>
  );
}
