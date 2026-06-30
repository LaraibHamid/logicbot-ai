export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "about", label: "About" },
  { id: "chatbot", label: "Chatbot" },
  { id: "contact", label: "Contact" },
];

export const FOOTER_LINKS = NAV_LINKS.filter((link) => link.id !== "contact");

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: "linkedin",
  },
];
