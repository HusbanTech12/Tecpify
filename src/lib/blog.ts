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
    image: "/assets/pages/services-webdev.jpg",
    imageAlt: "Tecpify developers collaborating on a business website in the studio",
    body: [
      "A business website should make the next step obvious. Visitors need to understand what you offer, who it is for, and how to start a conversation without hunting through the page.",
      "That usually means a clear homepage story, service pages with real detail, fast loading on mobile, and contact paths that work on every screen. Design supports those jobs. It does not replace them.",
      "Different businesses need different website types — a clinic site is not an e-commerce store, and a campaign landing page is not a full corporate site. The structure should follow the job the website has to do.",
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
    image: "/assets/pages/services-seo.jpg",
    imageAlt: "Tecpify team reviewing search visibility in a working session",
    body: [
      "Search visibility depends on more than keywords. Pages need a logical structure, readable headings, crawlable links, and content that answers the questions people actually ask.",
      "Technical SEO, on-page copy, and ongoing content work best as one system. A fast, well-organized site gives every later campaign a stronger base.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "video-that-earns-attention",
    category: "Video Editing & Production",
    service: "video",
    title: "Video that earns attention quickly",
    excerpt:
      "How pacing, clarity, and a strong opening help a brand video hold interest.",
    image: "/assets/pages/services-video.jpg",
    imageAlt: "Tecpify production team filming and reviewing a brand video",
    body: [
      "A useful brand video makes the offer clear in the first few seconds. Viewers should understand who it is for, what problem it solves, and what to do next.",
      "Editing supports that job: tighter pacing, readable captions, and visuals that match the message. Length matters less than whether each scene earns its place.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "social-content-that-stays-consistent",
    category: "Social Media Marketing",
    service: "social",
    title: "Social content that stays consistent",
    excerpt:
      "Why a simple content rhythm often outperforms scattered posting.",
    image: "/assets/pages/services-social.jpg",
    imageAlt: "Tecpify social team reviewing campaign posts together",
    body: [
      "Social media works when the brand shows up with a recognizable voice, useful posts, and a clear reason to follow. Random bursts of content rarely build that trust.",
      "A practical calendar, a small set of content themes, and visuals that match the website make the brand easier to remember across channels.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "every-business-needs-the-right-website",
    category: "Web Development",
    service: "web-development",
    title: "Every business needs the right website",
    excerpt:
      "How to choose between a brochure site, a store, a booking flow, or a custom build.",
    image: "/assets/pages/services-websites.jpg",
    imageAlt: "Tecpify team reviewing different website types with a client",
    body: [
      "There is no single website template that fits every business. A restaurant needs menus and reservations. A store needs products and checkout. A service company needs trust, proof, and a simple inquiry path.",
      "The right build starts by naming the visitor, the offer, and the action that matters. From there, pages, features, and content can be planned without extra clutter.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
  {
    slug: "meetings-that-make-better-websites",
    category: "Process",
    service: "other",
    title: "Meetings that make better websites",
    excerpt:
      "Why discovery conversations save time later in design and development.",
    image: "/assets/pages/about-hero-meeting.jpg",
    imageAlt: "Tecpify team in a conference room meeting around project plans",
    body: [
      "The strongest websites usually begin with a clear conversation. Goals, audience, offers, and constraints are easier to solve in a meeting than after a design is already underway.",
      "A short discovery session helps the team agree on pages, priorities, and the next decision. That keeps the build focused and the launch calmer.",
      "This sample article is a layout placeholder. Replace it with a published Tecpify post when the journal is ready.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
