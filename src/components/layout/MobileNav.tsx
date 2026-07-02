"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open menu"
        className="md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-6" />
      </Button>
      <SheetContent side="right" className="w-4/5">
        <SheetHeader className="border-b">
          <SheetTitle>
            <Logo />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;

            if (item.href === "/services") {
              const servicesActive = pathname.startsWith("/services");
              return (
                <div key={item.href}>
                  <div className="flex items-center">
                    <SheetClose asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex-1 rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted",
                          servicesActive ? "bg-muted text-primary" : "text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                    <button
                      type="button"
                      aria-label="Toggle services submenu"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                      className="rounded-md p-3 text-foreground transition-colors hover:bg-muted"
                    >
                      <ChevronDown className={cn("size-4 transition-transform duration-200", servicesOpen && "rotate-180")} />
                    </button>
                  </div>
                  {servicesOpen && (
                    <div className="mt-1 mb-1 ml-3 flex flex-col gap-1 border-l border-border pl-3">
                      {services.map((service) => (
                        <SheetClose asChild key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className={cn(
                              "rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted",
                              pathname === `/services/${service.slug}` ? "text-primary" : "text-muted-foreground"
                            )}
                          >
                            {service.shortTitle}
                          </Link>
                        </SheetClose>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <SheetClose asChild key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted",
                    active ? "bg-muted text-primary" : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
        <div className="border-t p-4">
          <Button asChild size="lg" className="w-full">
            <a href={siteConfig.phone.primaryHref}>
              <Phone className="size-4" />
              Call {siteConfig.phone.primary}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
