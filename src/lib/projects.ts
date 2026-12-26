export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  scope: string[];
  url: string;
};

export const projects: Project[] = [
  {
    slug: "alliancepay",
    title: "AlliancePay",
    category: "Web Development",
    image: "/assets/work/alliancepay.jpg",
    imageAlt: "AlliancePay POS platform homepage hero",
    summary:
      "A complete retail POS platform for independent stores — checkout, inventory, staff tools, and multi-location reporting.",
    description:
      "A modern retail POS platform for independent stores — covering checkout, inventory, employee management, loyalty, analytics, and multi-location operations in one product experience.",
    scope: ["POS Platform", "Product Marketing Site", "Responsive UI", "Conversion UX"],
    url: "https://alliance-pay-blush.vercel.app/",
  },
  {
    slug: "motorgleam",
    title: "Elite Motors",
    category: "Web Development",
    image: "/assets/work/motorgleam.jpg",
    imageAlt: "Elite Motors luxury dealership homepage hero",
    summary:
      "A premium automotive dealership site with cinematic hero visuals, inventory browsing, and conversion-focused CTAs.",
    description:
      "A luxury automotive dealership website with a cinematic dark hero, inventory pathways, and clear booking CTAs designed to convert premium vehicle shoppers.",
    scope: ["Dealership Website", "Luxury Branding", "Inventory UX", "CTA Design"],
    url: "https://motor-gleam-site.lovable.app/",
  },
  {
    slug: "shipsmart",
    title: "Ship Smart Solutions",
    category: "Web Development",
    image: "/assets/work/shipsmart.jpg",
    imageAlt: "Ship Smart Solutions logistics homepage hero",
    summary:
      "An enterprise freight and logistics site with live tracking UI, service modes, and quote-driven conversion flows.",
    description:
      "An enterprise logistics and trucking site featuring live shipment tracking UI, reefer/dry van/flatbed services, and quote-first conversion flows.",
    scope: ["Logistics Website", "Tracking UI", "Service Architecture", "Lead Generation"],
    url: "https://ship-smart-solution.vercel.app/",
  },
  {
    slug: "shoppk",
    title: "Shop.pk",
    category: "Web Development",
    image: "/assets/work/shoppk.jpg",
    imageAlt: "Shop.pk premium ecommerce homepage hero",
    summary:
      "A premium ecommerce storefront with curated collections, lookbook CTAs, and a polished shopping experience.",
    description:
      "A premium ecommerce experience built for curated fashion and lifestyle shopping — featuring collection browsing, lookbook storytelling, reviews, and conversion-focused product flows.",
    scope: ["Ecommerce Storefront", "Product Catalog UX", "Lookbook Design", "Conversion Funnels"],
    url: "https://quick-store-zlhe.vercel.app/",
  },
];
