/** Central company info, sourced from the live vancsurtraffic.ca site. */
export const siteConfig = {
  name: "Vancsur Traffic Management",
  shortName: "Vancsur",
  tagline: "Delivering safer roads and smarter traffic solutions.",
  description:
    "Vancsur Traffic Management delivers safe, reliable, and fully compliant traffic control solutions for construction, maintenance, and infrastructure projects across British Columbia.",
  url: "https://vancsurtraffic.ca",
  phone: {
    primary: "778-999-6762",
    primaryHref: "tel:+17789996762",
    primaryLabel: "24/7 Dispatch",
    secondary: "604-865-6600",
    secondaryHref: "tel:+16048656600",
    secondaryLabel: "Surrey Yard",
  },
  whatsapp: {
    number: "17789996762",
    href: "https://wa.me/17789996762",
  },
  email: {
    primary: "info@vancsurtraffic.com",
    primaryLabel: "General Inquiries",
    secondary: "dispatch@vancsurtraffic.com",
    secondaryLabel: "24/7 Dispatch",
  },
  addresses: [
    { label: "Langley Yard (Main)", line: "20211 66 Avenue, Langley, BC" },
    { label: "Surrey Yard", line: "Unit 401, 8148 128 St, Surrey, BC V3W 1R1" },
  ],
  serviceArea: "Proudly serving Surrey, Langley, and the Lower Mainland, BC",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  whyChooseUs: [
    {
      title: "Safety Comes First",
      description:
        "Safety isn't just a priority, it's our standard. Strict adherence to WorkSafeBC and MOTI regulations protects workers, motorists, and pedestrians on every site.",
    },
    {
      title: "Experienced & Certified Crew",
      description:
        "Our Traffic Control Persons and Lane Closure Technicians are fully certified, trained, and experienced across federal, provincial, and local regulations.",
    },
    {
      title: "Reliable & On Time",
      description:
        "Delays cost money. Our team shows up prepared, professional, and ready to keep your project on schedule.",
    },
    {
      title: "24/7 Availability",
      description:
        "Emergencies don't wait, and neither do we. Rapid-response scheduling for urgent traffic control needs, accidents, and weather-related emergencies.",
    },
    {
      title: "Competitive & Flexible Pricing",
      description:
        "We focus on long-term partnerships, with transparent rates tailored to fit your project scope, from small road projects to large highway operations.",
    },
    {
      title: "Professional Equipment & Setup",
      description:
        "Well-maintained signage, cones, barriers, and traffic control devices set up to industry best practices.",
    },
  ],
} as const;
