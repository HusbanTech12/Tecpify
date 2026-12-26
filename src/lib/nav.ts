export const siteNav = [
  { href: "/", label: "Home", id: "home" },
  { href: "/about", label: "About", id: "about" },
  { href: "/services", label: "Services", id: "services" },
  { href: "/portfolio", label: "Our Work", id: "portfolio" },
  { href: "/blog", label: "Blog", id: "blog" },
  { href: "/contact", label: "Contact", id: "contact" },
] as const;

export type SiteNavId = (typeof siteNav)[number]["id"];
