export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Capabilities", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
];

/**
 * Routes drawn on the light editorial surface: the nav switches to match. The home page mixes dark
 * and light sections, so there the nav follows the section under it (see data-nav-theme in Nav).
 */
const LIGHT_EXACT = ["/services", "/about", "/work", "/contact", "/blog", "/use-cases"];
const LIGHT_PREFIX = ["/services/", "/work/", "/blog/"];
export const isLightRoute = (path: string) => LIGHT_EXACT.includes(path) || LIGHT_PREFIX.some((p) => path.startsWith(p));

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Industries", href: "/use-cases" },
      { label: "Insights", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Labs",
    items: [
      { label: "Zaiphr Labs", href: "/labs" },
      { label: "AI Stack Finder", href: "/tools/ai-stack-finder" },
      { label: "AI tools directory", href: "/ai-tools" },
      { label: "AI News", href: "/news" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Cookies", href: "/legal/cookies" },
    ],
  },
];
