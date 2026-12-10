# Tecpify Website Build Instructions (`AGENTS.md`)

## Mission

Build a complete, production-quality, responsive website for **Tecpify**
using **Next.js**. Treat the supplied Tecpify homepage mockup image as
the primary visual source of truth. Recreate the design as a real
website---not as a flat image, screenshot, or single static canvas.

The reference mockup represents the homepage and its visible section
sequence. Match its overall composition, spacing, colors, typography,
visual hierarchy, card styling, glow effects, and brand treatment as
closely as practical while making every element responsive and
functional.

## 1. First steps: inspect before coding

1.  Inspect the existing repository before changing anything.
2.  Identify the current package manager, Next.js version, routing
    structure, styling approach, installed dependencies, and existing
    components.
3.  Preserve working project conventions and do not replace existing
    configuration unnecessarily.
4.  Locate the supplied mockup image. If it is not already in the
    repository, ask the user to place it at
    `public/reference/tecpify-homepage.webp` or use the actual supplied
    asset path available in the workspace. Do not invent a different
    reference.
5.  Review the full reference image at high resolution. Use it to guide
    layout proportions, section order, colors, imagery, and visual
    details.
6.  Before implementation, provide a short plan of the components and
    files you intend to create, then proceed unless blocked by a
    genuinely missing requirement.

## 2. Required technology stack

Use the existing compatible project setup, with this preferred stack:

-   **Framework:** Next.js (App Router preferred; retain Pages Router if
    the repository already uses it).
-   **Language:** TypeScript.
-   **UI:** React.
-   **Styling:** Tailwind CSS if already configured or straightforward
    to add. Otherwise use the project's existing styling system.
-   **Icons:** `lucide-react` where available; otherwise use a
    consistent icon library already installed.
-   **Animation:** CSS transitions/animations first. Use Framer Motion
    only if already installed or if adding it is justified.
-   **Fonts:** Use `next/font` with a clean modern sans-serif family.
    Prefer a geometric, highly legible font similar in feel to the
    reference.
-   **Images:** Use optimized local assets with `next/image` where
    appropriate.

Do not introduce a large UI component framework just to reproduce this
design. Keep dependencies lean.

## 3. Brand and visual direction

### Brand identity

-   Brand name: **Tecpify**
-   Use the supplied Tecpify logo asset if available. Do not redraw,
    distort, recolor, crop, or replace the logo with a generic icon.
-   Keep the logo's proportions intact and provide suitable clear space
    around it.
-   Brand personality: premium, modern, technology-focused, confident,
    innovative, and trustworthy.

### Color palette

Use the mockup as the color authority. Approximate palette:

-   Main page background: near-black / midnight navy (`#020817` to
    `#050D20`).
-   Secondary surface: deep navy (`#07152B`).
-   Card surface: dark blue-black with subtle gradient.
-   Primary electric blue: approximately `#087BFF`.
-   Bright cyan accent: approximately `#08C8F5`.
-   Main text: soft white (`#F5F8FF`).
-   Secondary text: cool muted blue-gray (`#B7C4D8`).
-   Borders: subtle blue (`rgba(30, 130, 255, 0.25)`).

These are starting values, not rigid replacements for colors sampled
from the supplied image. Keep contrast accessible.

### Visual treatment

-   Deep dark backgrounds with restrained blue radial glows.
-   Thin electric-blue highlights and subtle luminous borders.
-   Premium gradients, not excessive neon everywhere.
-   Rounded cards with consistent radii.
-   Subtle shadows and soft ambient light.
-   Strong, spacious typography and clear content hierarchy.
-   Avoid clutter, excessive glass effects, random gradients, and
    generic template styling.
-   Do not use bright white backgrounds or unrelated accent colors.

## 4. Homepage: reproduce the complete visible sequence

Implement the homepage in this exact order. The page must be a real
scrollable page with separate semantic sections.

### A. Header / Navigation

-   Place the Tecpify logo at the left.
-   Desktop navigation links: Home, Services, About, Portfolio,
    Testimonials, Contact.
-   Add a prominent blue-gradient **Get Started** CTA at the right.
-   Keep the header visually light and elegant against the dark
    background.
-   Make it sticky only if it can be done without obscuring content.
-   On mobile, use a proper accessible menu button and collapsible
    navigation.
-   All navigation links must work: scroll to the relevant homepage
    section or navigate to the appropriate page if one exists.
-   Add visible keyboard focus states.

### B. Hero section

-   Recreate the two-column composition: headline and CTAs on the left;
    large premium laptop/technology visual on the right.
-   Small pill label: **Innovate · Automate · Grow**.
-   Main headline:
    -   "Transform Your"
    -   "Business with"
    -   "Tecpify" highlighted in blue.
-   Supporting copy:
    -   "Smart solutions. Powerful technology."
    -   "Built for your growth."
-   Primary CTA: **Get Started**.
-   Secondary CTA: **Watch Demo**.
-   Use a high-quality laptop or technology visual with the Tecpify logo
    displayed on its screen if a suitable supplied asset exists.
-   Create the glowing orbital ring and platform lighting with CSS/SVG
    or carefully chosen assets where practical.
-   Do not use an unrelated stock image. If the exact hero visual is
    unavailable, create a tasteful dark technology composition that
    preserves the reference's layout and mood.
-   Keep the headline readable and the hero balanced at desktop and
    mobile widths.

### C. Trusted brands strip

-   Add a narrow trust strip below the hero.
-   Left-side label: **Trusted by Innovative Brands**.
-   Reproduce the logo-row treatment shown in the mockup only when brand
    marks are supplied or licensed/appropriate assets are available.
-   Do not imply that Google, Apple, Meta, Microsoft, Shopify, YouTube,
    or any other named company is an actual Tecpify client without
    verified permission and evidence.
-   If no real client logos are available, use neutral text such as
    "Built for ambitious businesses" or clearly marked illustrative
    placeholders that are not presented as endorsements.

### D. Services section

-   Eyebrow label: **Our Services**.
-   Heading: **What We Offer**.
-   Supporting text: "Comprehensive digital solutions to help you scale,
    automate, and succeed."
-   Five service cards, matching the reference's order and style:
    1.  Digital Marketing --- "Grow your brand with data-driven
        strategies."
    2.  Web Development --- "Build powerful and scalable websites."
    3.  UI/UX Design --- "Create exceptional user experiences."
    4.  Business Automation --- "Work smarter with smart solutions."
    5.  Brand Strategy --- "Build a memorable brand identity."
-   Use consistent icons, titles, short descriptions, subtle hover
    states, and blue accents.
-   Cards should align evenly on desktop and stack or form a horizontal
    scroll/grid on smaller screens without clipping.

### E. About section

-   Use a two-column layout: visual on the left, content in the middle,
    and statistics on the right where the viewport allows.
-   Eyebrow: **About Tecpify**.
-   Heading: **Turning Ideas Into Impact**.
-   Body copy: "At Tecpify, we blend creativity with technology to bring
    your ideas to life. From innovative solutions to strategic growth,
    we're here to help your business reach new heights."
-   CTA: **Learn More**.
-   Statistics shown in the mockup:
    -   500+ Projects Delivered
    -   250+ Happy Clients
    -   99% Client Satisfaction
-   IMPORTANT: Treat these figures as mockup placeholders. Do not
    publish them as factual business claims unless the user confirms
    they are accurate. If unconfirmed, use clearly editable placeholder
    data or replace the figures with non-quantified value statements
    until verified.
-   Use a premium office/building/technology visual that fits the
    reference. Prefer supplied brand assets; otherwise use a suitable
    licensed image or a custom CSS composition.

### F. Why Choose Tecpify section

-   Eyebrow: **Why Choose Tecpify**.
-   Heading: **Built for Your Success**.
-   Supporting copy: "We combine innovation, expertise, and dedication
    to deliver results that matter."
-   Four benefit items:
    -   Fast & Reliable --- "On-time delivery, every time."
    -   Premium Quality --- "Excellence in every detail."
    -   Dedicated Support --- "Always here for you."
    -   Growth Focused --- "Your success is our priority."
-   Use clean line icons and thin vertical dividers on desktop.
-   Keep the layout compact, premium, and easy to scan.

### G. Closing CTA banner

-   Large rounded dark panel with blue wave/glow decoration.
-   Heading: **Let's Build Something Great Together**.
-   Supporting copy: "Ready to take your business to the next level? Get
    in touch with us today."
-   CTA: **Contact Us**.
-   Link the CTA to the contact page or contact section.

### H. Footer

-   Tecpify logo and a concise brand statement.
-   Footer navigation: Home, Services, About, Portfolio, Contact.
-   Social links only when real URLs are supplied. Do not invent social
    profile URLs.
-   Copyright line with current year generated dynamically or maintained
    in a central constant.
-   Privacy Policy and Terms of Service links should only point to real
    pages. If those pages are not implemented, do not create misleading
    dead links; create clearly marked placeholders or omit the links
    until the pages exist.
-   Responsive multi-column layout that stacks cleanly on mobile.

## 5. Separate pages and routing

The supplied image is a homepage reference. Do not cram full pricing
tables, testimonials, portfolio galleries, or every business detail into
the homepage if the user wants a multi-page site.

Build a clean multi-page foundation with these routes:

-   `/` --- Home, matching the supplied mockup.
-   `/services` --- Dedicated services overview, with detailed service
    descriptions and relevant CTAs.
-   `/about` --- Company story, values, approach, and team content only
    where real details are supplied.
-   `/portfolio` --- Project gallery/case studies. Use clearly labeled
    sample placeholders until real projects are supplied; never
    fabricate client names or results.
-   `/testimonials` --- Testimonials page. Use real approved
    testimonials only; otherwise show a neutral "Client stories coming
    soon" state or editable placeholders clearly marked as sample
    content.
-   `/contact` --- Contact page with a functional, validated contact
    form UI.

Do not add a pricing page or pricing section unless the user
specifically requests one. Do not place a pricing table on the homepage.

The header and footer should be shared across pages. Use Next.js layouts
and reusable components rather than duplicating markup.

## 6. Contact form behavior

Create a professional contact form with:

-   Name
-   Email
-   Company (optional)
-   Service of interest
-   Project details / message
-   Submit button

Requirements:

-   Client-side validation with helpful error messages.
-   Accessible labels and keyboard support.
-   Clear loading, success, and error states.
-   Do not pretend that messages are being delivered if no backend/email
    integration is configured.
-   If no submission backend exists, provide a clearly documented
    integration point and a safe demo state. Do not expose API keys or
    secrets in client code.

## 7. Responsive requirements

The site must work at common viewport widths:

-   Large desktop: 1440px and above.
-   Laptop: around 1280px.
-   Tablet: around 768px.
-   Mobile: 375px and 390px.

Rules:

-   No horizontal overflow.
-   No clipped text or cards.
-   Hero columns stack naturally on mobile.
-   Navigation becomes an accessible mobile menu.
-   Cards use responsive grids.
-   Images maintain aspect ratios and use appropriate object
    positioning.
-   Buttons remain easy to tap.
-   Typography scales smoothly using responsive sizes or `clamp()`.
-   Spacing is consistent across breakpoints.

## 8. Motion and interaction

Use subtle, performance-conscious interactions:

-   Smooth anchor scrolling.
-   Gentle hover lift/glow on cards and buttons.
-   Small transitions for navigation and menus.
-   Optional restrained entrance animations.
-   Respect `prefers-reduced-motion`.
-   Avoid constant distracting animations, heavy parallax, or effects
    that hurt performance.
-   Every button and link must have a meaningful destination or action.
    No decorative controls that appear functional but do nothing.

## 9. Code quality and architecture

-   Use reusable components for Header, Footer, Button, SectionHeading,
    ServiceCard, StatItem, BenefitItem, and CTA.
-   Keep route pages organized and maintainable.
-   Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
-   Use TypeScript types for component props and data.
-   Keep content in structured arrays/constants where appropriate.
-   Avoid giant monolithic page components.
-   Avoid unnecessary client components; use Server Components by
    default.
-   Add `"use client"` only where interactivity requires it.
-   Use descriptive filenames and consistent naming.
-   Do not leave debug code, console errors, unused imports, or
    placeholder links.
-   Add metadata (title, description, Open Graph basics) for each route.
-   Add a favicon using supplied brand assets if available.

## 10. Accessibility and performance

-   Maintain readable contrast.
-   Provide alt text for meaningful images; decorative images should
    have empty alt text.
-   Ensure forms have labels and errors are announced accessibly.
-   Ensure visible focus states and keyboard navigation.
-   Use optimized image formats and Next.js image handling.
-   Avoid oversized assets and layout shifts.
-   Use lazy loading for below-the-fold imagery.
-   Keep animations GPU-friendly and restrained.

## 11. Content integrity

Do not invent business facts. The following must be treated as
unverified until Tecpify confirms them:

-   Number of completed projects.
-   Number of clients.
-   Satisfaction percentages.
-   Named client relationships and partner logos.
-   Testimonials and review quotes.
-   Team members, qualifications, and years of experience.
-   Office address, phone number, email, and social URLs.
-   Case-study outcomes and conversion statistics.

Use editable content constants and neutral copy where facts are
unavailable. Make it easy for the user to replace placeholder content
later.

## 12. Build and verification checklist

After implementation:

1.  Install dependencies only if required.
2.  Run the project's lint command.
3.  Run TypeScript checks.
4.  Run the production build.
5.  Fix all errors and warnings caused by the implementation.
6.  Start the development server if the environment supports it.
7.  Inspect the homepage and every route visually at desktop and mobile
    sizes if browser tooling is available.
8.  Check all navigation, CTA links, mobile menu, and form states.
9.  Check for horizontal overflow and broken images.
10. Confirm that no fake testimonials, fake client endorsements, or
    unverified metrics are presented as facts.

## 13. Definition of done

The task is complete only when:

-   The homepage closely follows the supplied Tecpify mockup's section
    sequence and visual identity.
-   The site is implemented as real responsive React/Next.js
    components---not as a background screenshot.
-   The separate pages listed above exist and share consistent
    navigation and footer.
-   The site has no pricing section/page unless specifically requested.
-   Buttons, navigation, mobile menu, and form UI behave meaningfully.
-   The code is maintainable, typed, and organized.
-   Lint, type checks, and production build pass, or any environment
    limitation is explicitly reported.
-   Any unverified business claims remain clearly marked as placeholders
    or are omitted.

## Final instruction to the coding agent

Prioritize fidelity to the supplied reference image while delivering a
genuine, accessible, fast, maintainable multi-page Next.js website. Do
not redesign the brand, change the dark navy/electric-blue palette,
invent business information, or collapse separate pages into one long
landing page. If a real asset or business fact is missing, use a clearly
identified placeholder and report exactly what the user needs to
provide.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
