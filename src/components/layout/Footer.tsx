import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-secondary text-secondary-foreground">
      {/* top wave transition, matching the curve used elsewhere on the site */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -top-12 h-12 w-full text-secondary md:-top-16 md:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z"
        />
      </svg>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/70">
            {siteConfig.description}
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[
              { href: siteConfig.social.facebook, Icon: FaFacebookF, label: "Facebook" },
              { href: siteConfig.social.twitter, Icon: FaXTwitter, label: "Twitter" },
              { href: siteConfig.social.instagram, Icon: FaInstagram, label: "Instagram" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center bg-secondary-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[3fr_2fr] gap-8">
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-secondary-foreground/60">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center whitespace-nowrap text-secondary-foreground/80 transition-colors duration-300 hover:text-primary"
                  >
                    <ArrowRight className="mr-1.5 size-3.5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-secondary-foreground/60">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center whitespace-nowrap text-secondary-foreground/80 transition-colors duration-300 hover:text-primary"
                  >
                    <ArrowRight className="mr-1.5 size-3.5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-secondary-foreground/60">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-secondary-foreground/80">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
              <a
                href={siteConfig.phone.primaryHref}
                className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-primary"
              >
                {siteConfig.phone.primary}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <a
                href={`mailto:${siteConfig.email.primary}`}
                className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-primary"
              >
                {siteConfig.email.primary}
              </a>
            </li>
            {siteConfig.addresses.map((address) => (
              <li key={address.label} className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{address.line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-secondary-foreground/60 md:flex-row">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
