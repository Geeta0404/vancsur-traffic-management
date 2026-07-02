/**
 * Curated stock photography (Unsplash) used as placeholders throughout the
 * site. TODO: replace every entry here with real Vancsur Traffic Management
 * photography (crew, equipment, job sites) once supplied by the client.
 */
export type StockImage = { src: string; alt: string };

export const images = {
  heroFlagger: {
    src: "https://images.unsplash.com/photo-1605475723782-a93ee7d7e74d?q=80&w=1600&auto=format&fit=crop",
    alt: "Traffic control flagger in high-visibility gear holding a stop sign",
  },
  heroCones: {
    src: "https://images.unsplash.com/photo-1633431420170-acb0bb78c6f9?q=80&w=1200&auto=format&fit=crop",
    alt: "Orange and white traffic cone marking a work zone",
  },
  aboutTeam: {
    src: "https://images.unsplash.com/photo-1652303518379-c0ef1c9fb2b1?q=80&w=1400&auto=format&fit=crop",
    alt: "Traffic management crew in safety vests beside a work vehicle",
  },
  aboutSecondary: {
    src: "https://images.unsplash.com/photo-1757030689760-3ec8be7326ae?q=80&w=1400&auto=format&fit=crop",
    alt: "Road crew paving with an asphalt machine",
  },
  whyChooseUs: {
    src: "https://images.unsplash.com/photo-1776716088526-71191faca890?q=80&w=1400&auto=format&fit=crop",
    alt: "Construction worker in high-visibility vest at a street crossing",
  },
  ctaBanner: {
    src: "https://images.unsplash.com/photo-1596857028033-e323a15ad16e?q=80&w=1600&auto=format&fit=crop",
    alt: "Temporary road construction traffic signal at night",
  },
  contactSide: {
    src: "https://images.unsplash.com/photo-1762073574564-44b2a5f7c684?q=80&w=1400&auto=format&fit=crop",
    alt: "Traffic control crew managing a street closure",
  },
  services: {
    "traffic-control-person": {
      src: "https://images.unsplash.com/photo-1775193849929-3a963fa92b1f?q=80&w=1400&auto=format&fit=crop",
      alt: "Traffic control person in an orange vest holding directional flags",
    },
    "lane-closure-technician": {
      src: "https://images.unsplash.com/photo-1772743227676-abe1c313d205?q=80&w=1400&auto=format&fit=crop",
      alt: "Traffic barrels and barriers lining a lane closure on a city street",
    },
    "traffic-management-plans": {
      src: "https://plus.unsplash.com/premium_photo-1661500873955-67378401d8f6?q=80&w=1400&auto=format&fit=crop",
      alt: "Traffic management planner reviewing site plans on a tablet",
    },
    "special-events": {
      src: "https://images.unsplash.com/photo-1767567466917-1e9dd80c734f?q=80&w=1400&auto=format&fit=crop",
      alt: "Police vehicle providing traffic control support during a community parade",
    },
    "emergency-response": {
      src: "https://images.unsplash.com/photo-1762073574564-44b2a5f7c684?q=80&w=1400&auto=format&fit=crop",
      alt: "Emergency traffic control crew at a street closure",
    },
    "equipment-rental-sales": {
      src: "https://images.unsplash.com/photo-1605274568914-cfa1b7ff7e22?q=80&w=1400&auto=format&fit=crop",
      alt: "Traffic control cone and equipment ready for deployment",
    },
  },
} as const satisfies Record<string, StockImage | Record<string, StockImage>>;
