export const siteConfig = {
  name: "Tecpify",
  tagline: "Smart solutions. Powerful technology. Built for your growth.",
  description:
    "Tecpify builds smart digital solutions that help ambitious businesses innovate, automate, and grow.",
  url: "https://tecpify.com",
  copyrightYear: new Date().getFullYear(),
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    short:
      "Grow your brand with data-driven strategies.",
    description:
      "Plan and run campaigns that attract the right audience, improve conversion, and compound brand visibility across channels.",
    icon: "rocket" as const,
  },
  {
    id: "web-development",
    title: "Web Development",
    short: "Build powerful and scalable websites.",
    description:
      "Ship fast, secure, and maintainable web experiences with modern frameworks, clean architecture, and performance-first delivery.",
    icon: "code" as const,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    short: "Create exceptional user experiences.",
    description:
      "Design interfaces that feel intuitive, look premium, and guide users toward meaningful actions without friction.",
    icon: "layout" as const,
  },
  {
    id: "business-automation",
    title: "Business Automation",
    short: "Work smarter with smart solutions.",
    description:
      "Automate repetitive workflows, connect your tools, and free your team to focus on high-impact work.",
    icon: "cog" as const,
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    short: "Build a memorable brand identity.",
    description:
      "Clarify positioning, messaging, and visual identity so your brand stays consistent and memorable at every touchpoint.",
    icon: "pen" as const,
  },
] as const;

export const benefits = [
  {
    title: "Fast & Reliable",
    description: "On-time delivery, every time.",
    icon: "zap" as const,
  },
  {
    title: "Premium Quality",
    description: "Excellence in every detail.",
    icon: "shield" as const,
  },
  {
    title: "Dedicated Support",
    description: "Always here for you.",
    icon: "headset" as const,
  },
  {
    title: "Growth Focused",
    description: "Your success is our priority.",
    icon: "chart" as const,
  },
] as const;

/** Sample metrics from the mockup — replace once Tecpify confirms real figures. */
export const aboutStats = [
  {
    value: "500+",
    label: "Projects Delivered",
    icon: "briefcase" as const,
    isPlaceholder: true,
  },
  {
    value: "250+",
    label: "Happy Clients",
    icon: "users" as const,
    isPlaceholder: true,
  },
  {
    value: "99%",
    label: "Client Satisfaction",
    icon: "star" as const,
    isPlaceholder: true,
  },
] as const;

export const aboutCopy = {
  eyebrow: "About Tecpify",
  heading: "Turning Ideas Into Impact",
  body: "At Tecpify, we blend creativity with technology to bring your ideas to life. From innovative solutions to strategic growth, we're here to help your business reach new heights.",
} as const;

export const values = [
  {
    title: "Clarity first",
    description:
      "We start with goals, constraints, and outcomes so every decision moves the business forward.",
  },
  {
    title: "Craft with purpose",
    description:
      "Design and engineering work together so experiences feel polished, fast, and dependable.",
  },
  {
    title: "Partnership mindset",
    description:
      "We collaborate closely, communicate clearly, and stay accountable from kickoff through launch.",
  },
] as const;

export const portfolioPlaceholders = [
  {
    title: "Commerce Experience Refresh",
    category: "Web Development",
    summary:
      "Sample project placeholder — replace with a real Tecpify case study, client name, and outcomes.",
  },
  {
    title: "Brand System Launch",
    category: "Brand Strategy",
    summary:
      "Sample project placeholder — replace with approved portfolio details and assets.",
  },
  {
    title: "Automation Playbook",
    category: "Business Automation",
    summary:
      "Sample project placeholder — replace with verified workflow and impact notes.",
  },
  {
    title: "Product Interface Redesign",
    category: "UI/UX Design",
    summary:
      "Sample project placeholder — replace with real screens and results once available.",
  },
  {
    title: "Demand Generation System",
    category: "Digital Marketing",
    summary:
      "Sample project placeholder — replace with campaign scope and approved metrics.",
  },
  {
    title: "Platform Rebuild",
    category: "Web Development",
    summary:
      "Sample project placeholder — replace with architecture notes and delivery highlights.",
  },
] as const;

export const serviceOptions = [
  "Digital Marketing",
  "Web Development",
  "UI/UX Design",
  "Business Automation",
  "Brand Strategy",
  "Not sure yet",
] as const;
