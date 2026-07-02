"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const contactItems = [
  { icon: Phone, label: "Phone Number", value: siteConfig.phone.primary, href: siteConfig.phone.primaryHref },
  { icon: Mail, label: "Email Address", value: siteConfig.email.primary, href: `mailto:${siteConfig.email.primary}` },
  { icon: MapPin, label: "Our Location", value: "Surrey, BC", href: "/contact" },
];

const socialLinks = [
  { href: siteConfig.social.facebook, Icon: FaFacebookF, label: "Facebook" },
  { href: siteConfig.social.twitter, Icon: FaXTwitter, label: "Twitter" },
  { href: siteConfig.social.instagram, Icon: FaInstagram, label: "Instagram" },
];

/** Two-row header: dark contact-info bar on top, orange nav bar below. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <>
      {/* top info bar — scrolls away with the page */}
      <div className="hidden bg-secondary text-secondary-foreground lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Logo />
          <div className="flex items-center gap-10">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="flex items-center gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-md border-2 border-primary text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-base font-bold text-secondary-foreground">{value}</span>
                  <span className="block text-xs text-secondary-foreground/60">{label}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* nav bar — stays pinned to the top on scroll */}
      <header
        className={cn("sticky top-0 z-40 bg-primary transition-shadow duration-300", scrolled && "shadow-md")}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          {/* mobile: logo + hamburger */}
          <div className="flex w-full items-center justify-between py-3 lg:hidden">
            <Logo />
            <span className="[&_svg]:text-primary-foreground">
              <MobileNav />
            </span>
          </div>

          {/* desktop: nav links + socials */}
          <nav className="hidden h-16 items-stretch lg:flex">
            {siteConfig.nav.map((item) => {
              if (item.href === "/services") {
                const active = pathname.startsWith(item.href);
                return (
                  <div key={item.href} className="group relative flex h-full items-stretch">
                    <Link
                      href={item.href}
                      className={cn(
                        "flex h-full items-center gap-1.5 px-5 text-sm font-semibold tracking-wide uppercase transition-colors",
                        active
                          ? "bg-[oklch(from_var(--primary)_calc(l_-_0.16)_c_h)] text-primary-foreground"
                          : "text-primary-foreground hover:text-secondary"
                      )}
                    >
                      {item.label}
                      <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    <div className="invisible absolute top-full left-0 z-50 w-64 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="mt-1 overflow-hidden rounded-lg border border-border bg-card py-2 shadow-xl">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-muted hover:text-primary"
                            >
                              <service.icon className="size-4 shrink-0 text-primary" />
                              {service.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex h-full items-center px-5 text-sm font-semibold tracking-wide uppercase transition-colors",
                    pathname === item.href
                      ? "bg-[oklch(from_var(--primary)_calc(l_-_0.16)_c_h)] text-primary-foreground"
                      : "text-primary-foreground hover:text-secondary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-3.5 lg:flex">
            {socialLinks.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
