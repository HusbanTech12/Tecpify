export type BlogPost = {
  slug: string;
  category: string;
  service: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
};

/** Sample journal entries for layout. Replace with published Tecpify posts. */
export const blogPosts: BlogPost[] = [
  {
    slug: "growth-ready-website",
    category: "Web Development",
    service: "web-development",
    title: "What a growth-ready website needs",
    excerpt:
      "A practical look at structure, speed, and conversion paths for a business website.",
    image: "/assets/services/web-development.jpg",
    imageAlt:
      "Premium black and gold 3D render of floating glass browser interfaces for web development",
    body: [
      "A business website should make the next step obvious. Visitors need to understand what you offer, who it is for, and how to start a conversation without hunting through the page.",
      "That usually means a clear homepage story, service pages with real detail, fast loading on mobile, and contact paths that work on every screen. Design supports those jobs. It does not replace them.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "search-visibility-starts-with-structure",
    category: "SEO Optimization",
    service: "seo",
    title: "Search visibility starts with a clear site",
    excerpt:
      "How technical SEO, page structure, and useful content work together.",
    image: "/assets/services/seo-optimization.jpg",
    imageAlt:
      "Premium black and gold 3D render of a golden magnifying glass over a rising growth chart for SEO optimization",
    body: [
      "Search visibility depends on more than keywords. Pages need a logical structure, readable headings, crawlable links, and content that answers the questions people actually ask.",
      "Technical SEO, on-page copy, and ongoing content work best as one system. A fast, well-organized site gives every later campaign a stronger base.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "where-automation-helps-first",
    category: "Business Automation",
    service: "automation",
    title: "Where business automation actually helps",
    excerpt:
      "Which repetitive workflows are worth connecting first.",
    image: "/assets/services/business-automation.jpg",
    imageAlt:
      "Premium black and gold visual representing business automation workflows",
    body: [
      "Automation is most useful on work that repeats: lead capture, follow-up, reporting, and handoffs between tools. Start with one workflow that already costs time every week.",
      "The goal is a reliable path from inquiry to action, with fewer manual copies and fewer missed steps. Custom systems should match how the business already operates.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
];
