export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/garden", label: "Garden & Greenhouse" },
  { href: "/shop", label: "Shop" },
  { href: "/sponsor", label: "Sponsor a Tree" },
  { href: "/impact", label: "Our Impact" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
] as const;

/** Header text links — Shop/Sponsor live in page CTAs; Get Involved is a CTA button. */
export const headerNavLinks = [
  { href: "/", label: "Home" },
  { href: "/garden", label: "Garden & Greenhouse" },
  { href: "/impact", label: "Our Impact" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
] as const;

export const headerCta = {
  href: "/get-involved",
  label: "Get Involved",
} as const;

export const socialLinks = [
  {
    href: "https://instagram.com/",
    label: "Instagram",
    icon: "instagram",
  },
  {
    href: "https://facebook.com/",
    label: "Facebook",
    icon: "facebook",
  },
  {
    href: "https://x.com/",
    label: "X",
    icon: "x",
  },
  {
    href: "https://youtube.com/",
    label: "YouTube",
    icon: "youtube",
  },
] as const;
