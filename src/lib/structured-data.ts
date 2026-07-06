import { siteConfig } from "@/lib/site-config";

/** 24/7 availability, expressed as an OpeningHoursSpecification covering every day. */
const allDayEveryDay = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "00:00",
  closes: "23:59",
};

const areaServed = ["Surrey", "Langley", "Lower Mainland British Columbia"];

/** LocalBusiness JSON-LD for both yards, grouped under one @graph. Langley is the primary/main yard. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#langley-yard`,
      name: `${siteConfig.name} - Langley (Main)`,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/logo.png`,
      telephone: siteConfig.phone.primaryHref.replace("tel:", ""),
      email: siteConfig.email.primary,
      description: siteConfig.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "20211 66 Avenue",
        addressLocality: "Langley",
        addressRegion: "BC",
        addressCountry: "CA",
      },
      areaServed,
      openingHoursSpecification: [allDayEveryDay],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#surrey-yard`,
      name: `${siteConfig.name} - Surrey`,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/logo.png`,
      telephone: siteConfig.phone.secondaryHref.replace("tel:", ""),
      email: siteConfig.email.primary,
      description: siteConfig.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Unit 401, 8148 128 St",
        addressLocality: "Surrey",
        addressRegion: "BC",
        postalCode: "V3W 1R1",
        addressCountry: "CA",
      },
      areaServed,
      openingHoursSpecification: [allDayEveryDay],
    },
  ],
};
