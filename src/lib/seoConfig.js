
// src/lib/seoConfig.js

import { SERVICE_PAGES, RESOURCES } from "./content.js";

export const SITE_URL = "https://calalitgupta.in";
export const OG_IMAGE = `${SITE_URL}/og-image.webp`;
export const LOGO_URL = `${SITE_URL}/logo-512.png`;

/**
 * Directory routes are published with index.html,
 * so canonical URLs consistently end in "/".
 */
export const canonicalPath = (path = "/") => {
  const cleanPath = `/${String(path)
    .split("?")[0]
    .split("#")[0]
    .split("/")
    .filter(Boolean)
    .join("/")}`;

  return cleanPath === "/" ? "/" : `${cleanPath}/`;
};

export const canonicalUrl = (path = "/") =>
  `${SITE_URL}${canonicalPath(path)}`;

/**
 * Primary professional identity:
 * CA Lalit Gupta
 *
 * Associated professional firm:
 * LG & Associates
 *
 * Keep the firm's actual name consistent across
 * website content, contact details and structured data.
 */
export const FIRM = {
  name: "LG & Associates",

  alternateName: [
    "CA Lalit Gupta",
    "CA Lalit Gupta Siliguri",
    "LG & Associates Chartered Accountants",
    "Lalit Gupta Chartered Accountant",
  ],

  legalName: "LG & Associates",

  founder: "CA Lalit Gupta",

  phone: "+91-98320-93139",
  phoneIntl: "+919832093139",
  email: "cacslalitgupta@gmail.com",

  streetAddress: "Nehru Road, Ward 8, Khalpara",
  locality: "Siliguri",
  region: "West Bengal",
  postalCode: "734005",
  country: "IN",

  latitude: 26.707250279621732,
  longitude: 88.424475582686,

  sameAs: [
    "https://g.page/r/CcWW9FkiRUSkEBE",
    "https://www.facebook.com/lalit.gupta.58367",
    "https://in.linkedin.com/in/ca-lalit-gupta-9895497a",
  ],
};

const crumb = (name, path) => ({
  name,
  path,
});

const HOME = crumb("Home", "/");

/**
 * Route-specific SEO configuration.
 *
 * Homepage prioritizes CA Lalit Gupta.
 * Other pages retain relevant service and firm branding.
 */
export const SEO_BY_PATH = {
  "/": {
    type: "home",

    title:
      "CA Lalit Gupta | Chartered Accountant in Siliguri | LG & Associates",

    description:
      "CA Lalit Gupta, Chartered Accountant in Siliguri, provides professional GST, income tax, audit, accounting, TDS and company compliance services across North Bengal and India.",

    breadcrumbs: [HOME],
  },

  "/about": {
    type: "page",

    title:
      "About CA Lalit Gupta | Chartered Accountant in Siliguri",

    description:
      "Learn about CA Lalit Gupta, Chartered Accountant and founder of LG & Associates, providing professional accounting, taxation and compliance services in Siliguri, West Bengal.",

    breadcrumbs: [
      HOME,
      crumb("About CA Lalit Gupta", "/about"),
    ],
  },

  "/services": {
    type: "page",

    title:
      "CA Services in Siliguri | GST, ITR, Audit & Tax | LG & Associates",

    description:
      "Explore professional CA services in Siliguri by CA Lalit Gupta and LG & Associates, including ITR filing, GST registration and returns, tax audit, accounting, TDS and company registration.",

    breadcrumbs: [
      HOME,
      crumb("CA Services in Siliguri", "/services"),
    ],
  },

  "/process": {
    type: "page",

    title:
      "Our Working Process | CA Lalit Gupta | LG & Associates",

    description:
      "Understand how CA Lalit Gupta and LG & Associates work with individuals, traders and businesses, from the initial consultation to taxation, accounting and compliance support.",

    breadcrumbs: [
      HOME,
      crumb("Our Process", "/process"),
    ],
  },

  "/reviews": {
    type: "page",

    title:
      "Client Feedback | CA Lalit Gupta | LG & Associates",

    description:
      "Explore the client feedback policy and Google Business Profile of CA Lalit Gupta and LG & Associates in Khalpara, Siliguri.",

    breadcrumbs: [
      HOME,
      crumb("Client Feedback", "/reviews"),
    ],
  },

  "/faq": {
    type: "faq",

    title:
      "FAQs About CA Services, ITR, GST & Audit in Siliguri",

    description:
      "Find answers to common questions about hiring a CA in Siliguri, income tax return filing, GST registration, tax audits and accounting services from CA Lalit Gupta and LG & Associates.",

    breadcrumbs: [
      HOME,
      crumb("FAQ", "/faq"),
    ],
  },

  "/contact": {
    type: "contact",

    title:
      "Contact CA Lalit Gupta | LG & Associates, Siliguri",

    description:
      "Contact CA Lalit Gupta and LG & Associates at Nehru Road, Ward 8, Khalpara, Siliguri 734005. Call +91-98320-93139 for professional tax, GST, audit and accounting assistance.",

    breadcrumbs: [
      HOME,
      crumb("Contact", "/contact"),
    ],
  },

  "/tools": {
    type: "page",

    title:
      "Free GST, EMI, SIP & Interest Calculators | CA Lalit Gupta",

    description:
      "Use free online GST, loan EMI, SIP and interest calculators from CA Lalit Gupta and LG & Associates, Chartered Accountants in Siliguri.",

    breadcrumbs: [
      HOME,
      crumb("Financial Calculators", "/tools"),
    ],
  },

  "/sitemap": {
    type: "page",

    title:
      "Website Sitemap | CA Lalit Gupta | LG & Associates",

    description:
      "Browse the website sitemap of CA Lalit Gupta and LG & Associates, including professional CA services, tax guides, resources and important website pages.",

    breadcrumbs: [
      HOME,
      crumb("Sitemap", "/sitemap"),
    ],
  },

  "/resources": {
    type: "page",

    title:
      "Tax & Accounting Guides | CA Lalit Gupta | Siliguri",

    description:
      "Explore practical guides about GST, income tax filing, accounting, taxation and business compliance from CA Lalit Gupta and LG & Associates.",

    breadcrumbs: [
      HOME,
      crumb("Resources", "/resources"),
    ],
  },

  // Legal pages

  "/terms": {
    type: "legal",

    title:
      "Terms & Conditions | LG & Associates",

    description:
      "Read the terms and conditions governing the use of calalitgupta.in and professional engagements with LG & Associates, Chartered Accountants, Siliguri, West Bengal.",

    breadcrumbs: [
      HOME,
      crumb("Terms & Conditions", "/terms"),
    ],
  },

  "/privacy": {
    type: "legal",

    title:
      "Privacy Policy | CA Lalit Gupta | LG & Associates",

    description:
      "Learn how CA Lalit Gupta and LG & Associates collect, use and protect information submitted through the website and during professional engagements.",

    breadcrumbs: [
      HOME,
      crumb("Privacy Policy", "/privacy"),
    ],
  },
};

// --------------------------------------------------
// SERVICE LANDING PAGES
// --------------------------------------------------

for (const sp of SERVICE_PAGES) {
  SEO_BY_PATH[`/services/${sp.slug}`] = {
    type: "service",

    slug: sp.slug,

    title: sp.metaTitle,

    description: sp.metaDescription,

    serviceName: sp.navTitle,

    breadcrumbs: [
      HOME,
      crumb("CA Services in Siliguri", "/services"),
      crumb(
        sp.navTitle,
        `/services/${sp.slug}`
      ),
    ],
  };
}

// --------------------------------------------------
// GUIDES / RESOURCE ARTICLES
// --------------------------------------------------

for (const r of RESOURCES) {
  SEO_BY_PATH[`/resources/${r.slug}`] = {
    type: "article",

    slug: r.slug,

    title: r.metaTitle,

    description: r.metaDescription,

    headline: r.title,

    datePublished: r.datePublished,

    dateModified: r.dateModified,

    breadcrumbs: [
      HOME,
      crumb("Resources", "/resources"),
      crumb(
        r.title,
        `/resources/${r.slug}`
      ),
    ],
  };
}

// --------------------------------------------------
// FALLBACK SEO
// --------------------------------------------------

export const FALLBACK_SEO = SEO_BY_PATH["/"];

/**
 * All indexable routes.
 * Used by the prerender script and sitemap generator.
 */
export const INDEXABLE_PATHS = Object.keys(SEO_BY_PATH);

// --------------------------------------------------
// ROUTE-SPECIFIC STRUCTURED DATA
// --------------------------------------------------

/**
 * Generates route-specific JSON-LD nodes:
 *
 * - BreadcrumbList
 * - Service
 * - BlogPosting
 * - WebPage
 *
 * The root Person, Organization, WebSite and
 * AccountingService entities should be defined
 * in the global website structured-data component.
 */
export function routeGraph(path, cfg = SEO_BY_PATH[path]) {
  if (!cfg) return [];

  const nodes = [];

  // Breadcrumb structured data
  if (cfg.breadcrumbs?.length) {
    nodes.push({
      "@type": "BreadcrumbList",

      itemListElement: cfg.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",

        position: i + 1,

        name: b.name,

        item: canonicalUrl(b.path),
      })),
    });
  }

  // Service structured data
  if (cfg.type === "service") {
    nodes.push({
      "@type": "Service",

      "@id": `${canonicalUrl(path)}#service`,

      name: cfg.serviceName,

      serviceType: cfg.serviceName,

      url: canonicalUrl(path),

      description: cfg.description,

      provider: {
        "@id": `${SITE_URL}/#firm`,
      },

      areaServed: [
        {
          "@type": "City",
          name: "Siliguri",
        },
        {
          "@type": "State",
          name: "West Bengal",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],
    });
  }

  // Article structured data
  if (cfg.type === "article") {
    nodes.push({
      "@type": "BlogPosting",

      "@id": `${canonicalUrl(path)}#article`,

      headline: cfg.headline,

      description: cfg.description,

      url: canonicalUrl(path),

      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl(path),
      },

      datePublished: cfg.datePublished,

      dateModified: cfg.dateModified,

      inLanguage: "en-IN",

      image: OG_IMAGE,

      author: {
        "@id": `${SITE_URL}/#lalit-gupta`,
      },

      publisher: {
        "@id": `${SITE_URL}/#firm`,
      },
    });
  }

  // Legal page structured data
  if (cfg.type === "legal") {
    nodes.push({
      "@type": "WebPage",

      "@id": `${canonicalUrl(path)}#webpage`,

      url: canonicalUrl(path),

      name: cfg.title,

      description: cfg.description,

      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },

      publisher: {
        "@id": `${SITE_URL}/#firm`,
      },
    });
  }

  return nodes;
}