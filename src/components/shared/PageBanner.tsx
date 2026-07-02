import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { images } from "@/lib/images";

type PageBannerProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: string;
  image?: { src: string; alt: string };
};

/** Shared dark banner for inner pages, matching the Hero's background-image + curve treatment. */
export function PageBanner({ eyebrow, title, description, breadcrumb, image }: PageBannerProps) {
  const bg = image ?? images.heroCones;

  return (
    <section className="relative isolate overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-20">
      <div aria-hidden="true" className="absolute inset-0">
        <Image src={bg.src} alt={bg.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-1.5 text-sm text-secondary-foreground/60">
          <Link href="/" className="hover:text-secondary-foreground">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-secondary-foreground/90">{breadcrumb}</span>
        </div>
        {eyebrow && (
          <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
            {eyebrow}
          </span>
        )}
        <h1 className="text-balance text-4xl text-secondary-foreground drop-shadow-md md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-balance text-secondary-foreground/75">
            {description}
          </p>
        )}
      </div>

      {/* bottom wave transition into next section, matching the Hero's curve */}
      <svg
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-12 w-full text-background md:h-16"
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
