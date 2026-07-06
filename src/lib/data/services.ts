import {
  HardHat,
  Cone,
  ClipboardList,
  PartyPopper,
  Siren,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { images } from "@/lib/images";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  body: string[];
  bullets: string[];
  icon: LucideIcon;
  image: { src: string; alt: string };
};

/** Service copy sourced from vancsurtraffic.ca (Services + individual service pages). */
export const services: Service[] = [
  {
    slug: "traffic-control-person",
    title: "Traffic Control Person (TCP)",
    shortTitle: "Traffic Control Person",
    summary:
      "We provide certified Traffic Control Persons to manage and direct traffic safely through construction and work zones. Our trained team ensures smooth traffic flow while protecting workers, motorists, and pedestrians at all times.",
    body: [
      "Traffic Control Personnel (TCP) play a crucial role in maintaining safety and order on roads, especially in Construction Zones, Special Events, and areas with Complex Traffic Patterns. They are the frontline workers who ensure that traffic flows smoothly and safely, while minimizing disruptions and potential hazards.",
      "Our TCP's work directly with Lane Closure Technicians (LCT) to execute effective and reliable Traffic Management Plans (TMP). We use Lane Closure Trucks, Cones, Barriers, and Signage to ensure road users have plenty of knowledge of upcoming Lane Closures and potential traffic delays. Our high-visibility apparel and signage also ensures that no matter time of day or weather outside, travelers will feel comfortable and safe on the road which is our highest priority.",
      "Our team's expertise and experience enable them to quickly adapt to changing traffic conditions, ensuring that disruptions are kept to a minimum and delays are reduced.",
      "Vancsur's Team is fully Trained & Certified to follow Federal, Provincial, and Local Regulations as well as Industry Standards related to Traffic Management. They are well-versed in the correct use of traffic control devices and the implementation of best practices, ensuring that all aspects of traffic control are compliant with the relevant guidelines. This adherence to regulations not only promotes Safety and Efficiency but also helps avoid fines and legal repercussions for the organizations involved in the project to follow worksafe , MOTI and local revolutions.",
    ],
    bullets: [
      "Certified for federal, provincial, and local regulations",
      "High-visibility apparel for day and night safety",
      "Compliant with WorkSafeBC, MOTI, and local requirements",
      "Clear communication with drivers and site crews",
    ],
    icon: HardHat,
    image: images.services["traffic-control-person"],
  },
  {
    slug: "lane-closure-technician",
    title: "Lane Closure Technician (LCT)",
    shortTitle: "Lane Closure Technician",
    summary:
      "Our Lane Closure Technicians set up and manage safe, compliant lane closures for road and highway projects. From signage placement to traffic device installation, we ensure every closure meets safety regulations and project requirements.",
    body: [
      "If not managed effectively, lane closures can often result in delays and traffic. Through careful planning and execution, Vancsur Traffic's lane closure services ensure that traffic continues to move smoothly despite the reduced number of available lanes.",
      "Lane closure services play a pivotal role in creating a safe working environment. Our expertise and services help to segregate the construction zone from the active lanes of traffic, reducing the risk of accidents and collisions. By establishing clear boundaries and providing adequate signage, lane closure services effectively guide motorists through construction areas, minimizing confusion and preventing potential safety hazards.",
    ],
    bullets: [
      "Signage placement and traffic device installation",
      "Compliant tapers and lane closure sequencing",
      "Coordinated setup and teardown for road and highway projects",
      "Continuous monitoring throughout the closure",
    ],
    icon: Cone,
    image: images.services["lane-closure-technician"],
  },
  {
    slug: "traffic-management-plans",
    title: "Traffic Management Plans (TMP)",
    shortTitle: "Traffic Management Plans",
    summary:
      "We develop detailed and fully compliant Traffic Management Plans tailored to your project needs. Our plans prioritize safety, minimize disruptions, and ensure efficient traffic flow throughout construction and maintenance operations.",
    body: [
      "Traffic Management Plans (TMPs) are vital tools that outline strategies and procedures to ensure the safe and efficient flow of traffic in various settings, including construction zones, maintenance projects, special events, or areas with complex traffic patterns. They serve as a comprehensive guide for traffic control personnel, construction crews, and local authorities, addressing potential challenges and disruptions.",
      "Vancsur Traffic will help to identify potential hazards and risks associated with a project or event and outline measures to mitigate these dangers. By clearly defining traffic flow patterns, detour routes, and the placement of traffic control devices, we help to prevent accidents and collisions. Our goal is to ultimately promoting a safer environment for everyone.",
      "One key characteristic which puts Vancsur Traffic Control ahead of its competitors is our 100% approval rating for obtaining the necessary City Permits required for road closures to be approved. We design customized Traffic Management Plans (TMP) which take into consideration the needs each Client and project requires, while ensuring to adhere to safety regulations and municipality bylaws. While others look to cut corners to complete projects, our company puts its right foot forward and uses proven methods, knowledge, and expertise to get the job done both effectively and efficiently.",
    ],
    bullets: [
      "Custom plans tailored to project scope and site conditions",
      "Prioritizes safety while reducing traffic disruption",
      "Prepared for contractor, municipal, and MOTI approval",
      "Covers signage, detours, and staging",
    ],
    icon: ClipboardList,
    image: images.services["traffic-management-plans"],
  },
  {
    slug: "special-events",
    title: "Special Events",
    shortTitle: "Special Events",
    summary:
      "Customized traffic control for community events, parades, and celebrations — including Nagar Kirtans, rallies, and festivals — plus large-scale infrastructure projects like bridges, tunnels, and transit systems.",
    body: [
      "At Vancsur Traffic Management, we understand that Special Events require detailed coordination, proactive planning, and seamless execution to ensure public safety and smooth traffic flow. From community gatherings to large-scale public celebrations, our team develops comprehensive Traffic Management Plans tailored specifically for events such as Nagar Kirtans, Parades, Rally gatherings, festivals, and cultural events. Each event presents unique challenges, including temporary road closures, high pedestrian volumes, transit detours, and emergency access requirements — all of which we carefully assess and manage.",
      "Our experienced team works closely with event organizers, municipal authorities, and emergency services to identify potential risks and implement effective traffic control strategies. We clearly define road closure points, detour routes, signage placement, barricade setups, and traffic control personnel positioning to minimize disruption while maintaining safe access for residents, businesses, and emergency responders. By anticipating congestion points and crowd movement patterns, we help prevent delays, confusion, and safety hazards.",
      "What sets Vancsur Traffic Management apart is our commitment to professionalism, compliance, and precision planning. We prioritize obtaining all necessary city permits and approvals, ensuring every event meets municipal regulations and safety standards. Rather than taking shortcuts, we focus on delivering customized solutions that reflect the specific needs of each Special Event. Our proven expertise, attention to detail, and dedication to safety allow event organizers to focus on hosting successful gatherings while we manage traffic operations efficiently and responsibly.",
    ],
    bullets: [
      "Community events: parades, rallies, and Nagar Kirtans",
      "Coordinated crowd and vehicle safety planning",
      "Scalable crews for events of any size",
      "Infrastructure projects: bridges, tunnels, and transit systems",
    ],
    icon: PartyPopper,
    image: images.services["special-events"],
  },
  {
    slug: "emergency-response",
    title: "24/7 Emergency Response",
    shortTitle: "Emergency Response",
    summary:
      "Our rapid-response team is available around the clock to handle urgent traffic control needs, including accidents, road hazards, and weather-related emergencies.",
    body: [
      "At Vancsur Traffic Management, we recognize that emergencies can occur at any time, without warning. Our 24/7 Emergency Response services are designed to provide immediate, reliable traffic control solutions when urgent situations arise, including motor vehicle accidents, infrastructure failures, utility emergencies, hazardous spills, fallen trees, and unexpected road closures. Rapid response and proper traffic management are critical in minimizing risk, preventing secondary incidents, and restoring normal traffic flow as quickly as possible.",
      "Our trained and certified traffic control professionals are available around the clock to deploy on short notice. We quickly assess the situation, secure the affected area, and implement effective traffic control measures, including lane closures, detours, signage placement, barricades, and traffic control personnel positioning. By working closely with emergency responders, utility companies, contractors, and municipal authorities, we help create a safe working environment while protecting motorists, pedestrians, and first responders.",
      "What sets Vancsur Traffic Management apart is our commitment to speed, preparedness, and professionalism. Our team is equipped with the necessary vehicles, equipment, and expertise to respond efficiently under high-pressure conditions. We prioritize safety, clear communication, and strict adherence to municipal regulations and industry standards. No matter the time of day or night, clients can rely on us to deliver dependable emergency traffic management solutions that reduce disruption and ensure public safety.",
    ],
    bullets: [
      "Available 24 hours a day, 7 days a week",
      "Rapid deployment for accidents and road hazards",
      "Weather-related emergency response",
      "Direct coordination with first responders",
    ],
    icon: Siren,
    image: images.services["emergency-response"],
  },
  {
    slug: "equipment-rental-sales",
    title: "Equipment Rental & Sales",
    shortTitle: "Equipment Rental & Sales",
    summary:
      "Providing traffic control equipment rental and sales for safe, roadway management during construction, maintenance, and special events.",
    body: [
      "Vancsur Traffic Management offers a complete range of Traffic Control Equipment Rental and Sales services designed to support safe and efficient traffic operations for any project or event. Whether you are planning a short-term road closure, a large-scale Nagar Kirtan, Parade, Rally, or long-term construction project, we provide high-quality, reliable equipment to meet your specific traffic management needs.",
      "Our inventory includes barricades, cones, signs, flashing lights, delineators, portable message boards, and other essential traffic control devices. Each piece of equipment is maintained to the highest standards, ensuring durability, visibility, and compliance with municipal regulations and safety standards. Clients can choose from flexible rental options or purchase equipment outright to suit both temporary and permanent traffic management requirements.",
      "What makes Vancsur Traffic Management stand out is our commitment to providing customized solutions. We not only supply equipment but also offer guidance on optimal placement, setup, and usage to maximize safety and efficiency. By combining quality products with expert advice, we help minimize traffic disruptions, maintain smooth flow, and ensure public safety during any event, including Nagar Kirtans, Parades, and Rally activities. Our goal is to empower clients with the right tools and knowledge to execute their traffic management plans effectively and confidently.",
    ],
    bullets: [
      "Signage, cones, barriers, and message boards",
      "Flexible rental terms for short or long-term projects",
      "Equipment sales for ongoing operations",
      "Well-maintained inventory ready for deployment",
    ],
    icon: Truck,
    image: images.services["equipment-rental-sales"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
