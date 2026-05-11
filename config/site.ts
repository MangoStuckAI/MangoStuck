export const siteConfig = {
  name: "Mango Stack AI",
  shortName: "MangoStack",
  domain: "mangostackai.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://mangostackai.com",
  tagline: "Your Complete Technology Partner",
  description:
    "Mango Stack AI helps startups and businesses build, automate, scale, and maintain their digital infrastructure — software engineering, AI automation, dedicated teams, and cloud operations.",
  keywords: [
    "AI Solutions Company",
    "Software Development Partner",
    "Dedicated Engineering Team",
    "Startup Technology Partner",
    "SaaS Development",
    "AI Automation Services",
    "Offshore Development Team",
  ],
  email: {
    hello: "hello@mangostackai.com",
    sales: "sales@mangostackai.com",
    careers: "careers@mangostackai.com",
    support: "support@mangostackai.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/mangostackai",
    twitter: "https://twitter.com/mangostackai",
    github: "https://github.com/mangostackai",
  },
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    "https://calendly.com/mangostackai/discovery",
  ogImage: "/assets/images/og-default.png",
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
