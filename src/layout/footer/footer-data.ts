export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export const footerSections: FooterSection[] = [
  {
    title: "Orders & Support",
    links: [
      { label: "Shipping & returns", href: "/shipping" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "About & Services",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Corporate", href: "/corporate" },
      { label: "Detox", href: "/detox" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "Twitter", href: "https://twitter.com" },
      { label: "Linkedin", href: "https://linkedin.com" },
    ],
  },
];