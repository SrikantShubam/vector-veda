import fs from "fs";
import path from "path";

let matter = null;
try {
  // Optional dependency: allow app to run even if install fails.
  // eslint-disable-next-line global-require
  matter = require("gray-matter");
} catch (_) {
  matter = null;
}

const DEFAULT_NAVIGATION = {
  brandName: "Vector Veda",
  brandHref: "/",
  ctaLabel: "Get in touch",
  ctaHref: "#contact",
  items: [
    { label: "Studio Presence", href: "#studio-presence" },
    { label: "Services", href: "#services" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "How It Works", href: "#process" },
    { label: "FAQ", href: "#faqs" },
    { label: "Get in touch", href: "#contact" }
  ]
};

const DEFAULT_FOOTER = {
  brandName: "Vector Veda",
  brandTagline: "A small team in Bengaluru building websites, apps and AI tools.",
  copyrightText: "(c) 2026, Vector Veda.",
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Contact", href: "#contact" }
  ],
  resourceLinks: [
    { label: "Privacy Policy", href: "./privacy-policy" },
    { label: "Terms Of Service", href: "./legals/terms-of-service" }
  ],
  socialLinks: [
    { label: "Email", href: "mailto:vector.veda.dev@gmail.com", icon: "Envelope" },
    { label: "Phone", href: "tel:+916202130675", icon: "Phone" }
  ]
};

const DEFAULT_HOMEPAGE = {
  hero: {
    statusText: "Taking new projects",
    titleLine1: "We build websites,",
    titleLine2: "apps and AI tools.",
    subtitle: "A small team in Bengaluru. We also run Studio Presence, websites for interior design studios.",
    primaryCtaLabel: "View Our Work",
    primaryCtaHref: "#case-studies",
    secondaryCtaLabel: "Get in touch",
    secondaryCtaHref: "#contact",
    featuredImpacts: []
  },
  studioPresence: {
    label: "Our product",
    title: "Studio Presence, our own product",
    description: "Websites and one enquiry list for interior design studios in India. We build the website, host it and keep it updated.",
    points: [
      "Website enquiries land in one list. Add calls, WhatsApp chats and walk-ins yourself.",
      "Your domain, photos and words stay yours.",
      "Free 7-day trial, with no automatic charge."
    ],
    ctaLabel: "Visit Studio Presence",
    ctaHref: "https://studiopresence.in/"
  },
  services: {
    label: "Services",
    title: "What We Build",
    description: "Websites, apps and AI tools, designed and built by the same small team.",
    cards: []
  },
  caseStudies: {
    label: "Work",
    title: "Case Studies",
    description: "Work for clients, and our own products.",
    items: [],
    inProgressLabel: "In progress",
    inProgress: []
  },
  process: {
    label: "Process",
    title: "How we work",
    description: "How a project goes, from the first talk to launch.",
    ctaLabel: "View Our Work",
    ctaHref: "#case-studies",
    steps: []
  },
  faq: {
    label: "Questions",
    title: "Frequently Asked Questions",
    description: "Common questions about how we work, what is included and support.",
    items: []
  },
  contact: {
    label: "Contact",
    title: "Ready to Build?",
    description: "45-minute discovery call. No pitch, just an honest assessment of your problem and what to build next.",
    submitLabel: "Get in touch",
    details: []
  }
};

function readMarkdown(fileName) {
  const filePath = path.join(process.cwd(), "content", fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  if (matter) {
    return matter(raw).data || {};
  }
  return {};
}

function readJson(fileName) {
  const filePath = path.join(process.cwd(), "content", fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

function mergeNavigation(data) {
  return {
    brandName: data?.brandName || DEFAULT_NAVIGATION.brandName,
    brandHref: data?.brandHref || DEFAULT_NAVIGATION.brandHref,
    ctaLabel: data?.ctaLabel || DEFAULT_NAVIGATION.ctaLabel,
    ctaHref: data?.ctaHref || DEFAULT_NAVIGATION.ctaHref,
    items: Array.isArray(data?.items) && data.items.length ? data.items : DEFAULT_NAVIGATION.items
  };
}

function mergeFooter(data) {
  return {
    brandName: data?.brandName || DEFAULT_FOOTER.brandName,
    brandTagline: data?.brandTagline || DEFAULT_FOOTER.brandTagline,
    copyrightText: data?.copyrightText || DEFAULT_FOOTER.copyrightText,
    navLinks: Array.isArray(data?.navLinks) && data.navLinks.length ? data.navLinks : DEFAULT_FOOTER.navLinks,
    resourceLinks:
      Array.isArray(data?.resourceLinks) && data.resourceLinks.length
        ? data.resourceLinks
        : DEFAULT_FOOTER.resourceLinks,
    socialLinks: Array.isArray(data?.socialLinks) && data.socialLinks.length ? data.socialLinks : DEFAULT_FOOTER.socialLinks
  };
}

function mergeHomepage(data) {
  return {
    ...DEFAULT_HOMEPAGE,
    ...data,
    hero: {
      ...DEFAULT_HOMEPAGE.hero,
      ...(data?.hero || {})
    },
    studioPresence: {
      ...DEFAULT_HOMEPAGE.studioPresence,
      ...(data?.studioPresence || {})
    },
    services: {
      ...DEFAULT_HOMEPAGE.services,
      ...(data?.services || {})
    },
    caseStudies: {
      ...DEFAULT_HOMEPAGE.caseStudies,
      ...(data?.caseStudies || {})
    },
    process: {
      ...DEFAULT_HOMEPAGE.process,
      ...(data?.process || {})
    },
    faq: {
      ...DEFAULT_HOMEPAGE.faq,
      ...(data?.faq || {})
    },
    contact: {
      ...DEFAULT_HOMEPAGE.contact,
      ...(data?.contact || {})
    }
  };
}

export function getNavigationData() {
  try {
    return mergeNavigation(readMarkdown("navigation.md"));
  } catch (_) {
    return DEFAULT_NAVIGATION;
  }
}

export function getFooterData() {
  try {
    return mergeFooter(readMarkdown("footer.md"));
  } catch (_) {
    return DEFAULT_FOOTER;
  }
}

export function getHomepageData() {
  try {
    return mergeHomepage(readJson("homepage.json"));
  } catch (_) {
    return DEFAULT_HOMEPAGE;
  }
}

export function getSiteContent() {
  return {
    navigation: getNavigationData(),
    footer: getFooterData(),
    homepage: getHomepageData()
  };
}
