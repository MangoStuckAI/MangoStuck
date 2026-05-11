export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work",
    items: [
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Case Studies", href: "/case-studies" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "hello@mangostackai.com", href: "mailto:hello@mangostackai.com" },
      { label: "Book a call", href: "/contact" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/mangostackai" },
    ],
  },
];
