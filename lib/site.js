// Global identity & contact info. Edit here, used across the site.
export const SITE = {
  name: "Ahmad GUEYE",
  initials: "AG",
  // Set NEXT_PUBLIC_SITE_URL to the production domain (used for OG/meta URLs)
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "seydinag023@gmail.com",
  company: { name: "Webikoo", href: "https://webikoo.pro" },
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/muhammadguey" },
    { name: "GitHub", href: "https://github.com/ahmadgueye" },
  ],
};

export const STATS = [
  { value: "40+", key: "projects" },
  { value: "~\u202F5", key: "years" },
  { value: "2e", valueEn: "2nd", key: "hackathon" },
];
