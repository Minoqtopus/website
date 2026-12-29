import { caseStudies } from "@/data/portfolio";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { founder, socialUrls } from "@/lib/social";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  legalName: "Minoqtopus LLC",
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "30 N Gould St, Ste R",
    addressLocality: "Sheridan",
    addressRegion: "WY",
    postalCode: "82801",
    addressCountry: "US",
  },
  logo: `${SITE_URL}/images/brand/logo.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Minoqtopus LLC is a software company registered in Wyoming, United States, building custom web and mobile applications, SaaS products and AI integrations.",
  email: "minoqtopus.agency@gmail.com",
  sameAs: socialUrls,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "minoqtopus.agency@gmail.com",
    availableLanguage: ["English"],
  },
  // The brand and its web presence date from 2024; the Wyoming LLC was
  // registered later, so the two are recorded separately rather than
  // collapsing one into the other.
  foundingDate: "2024",
  founder: {
    "@type": "Person",
    name: founder.name,
    jobTitle: "Founder",
    url: founder.url,
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Wyoming Secretary of State Filing ID",
    value: "2026-002102521",
  },
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 1 },
  areaServed: "Worldwide",
  knowsAbout: [
    "Custom software development",
    "Web application development",
    "Mobile application development",
    "API integrations",
    "SaaS development",
    "AI integration",
  ],
};

// Declares the site's primary sections. Google uses this as one input when
// deciding whether to show sitelinks under the main result; it does not
// guarantee them, and the choice stays Google's.
const navigationSchema = [
  { name: "Services", path: "/services", description: "Full-stack engineering, mobile, cloud, AI and custom agent development." },
  { name: "Projects", path: "/projects", description: "Case studies from products we have designed, built and shipped." },
  { name: "About", path: "/about", description: "Who we are and how we run engagements." },
  { name: "Careers", path: "/jobs", description: "Open roles at Minoqtopus." },
  { name: "Contact", path: "/contact", description: "Start a project or book a consultation." },
].map((item) => ({
  "@context": "https://schema.org",
  "@type": "SiteNavigationElement",
  name: item.name,
  description: item.description,
  url: `${SITE_URL}${item.path}`,
}));

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Official website of Minoqtopus LLC, a US-registered custom software development company.",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/projects?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Custom software development company offering full-stack engineering, mobile apps, cloud infrastructure, SaaS platforms and AI integration.",
  areaServed: "Worldwide",
  priceRange: "$$$$",
  serviceType: [
    "Custom Software Development",
    "Web Development",
    "Mobile App Development",
    "SaaS Development",
    "AI Development",
    "Cloud & DevOps",
    "Product Design",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Minoqtopus offer as a software company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Minoqtopus offers full-stack software development, mobile app development, cloud and DevOps, product design, e-commerce solutions, and AI engineering for startups and enterprises.",
      },
    },
    {
      "@type": "Question",
      name: "Does Minoqtopus work on a project basis or long term?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Both. Minoqtopus LLC takes on fixed-scope projects with defined deliverables, and also works as an embedded engineering partner on longer engagements.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does this IT business serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Minoqtopus builds software for fintech, healthcare, energy, AI and data, SaaS, and enterprise clients across the US and globally.",
      },
    },
    {
      "@type": "Question",
      name: "How do I start a project with Minoqtopus?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact Minoqtopus through the website contact form or email minoqtopus.agency@gmail.com to schedule a consultation and receive a tailored project plan.",
      },
    },
  ],
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Minoqtopus Software Development Portfolio",
  itemListElement: caseStudies.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE_URL}/projects/${study.slug}`,
    name: study.name,
  })),
};

export default function StructuredData() {
  const schemas = [
    organizationSchema,
    ...navigationSchema,
    websiteSchema,
    professionalServiceSchema,
    faqSchema,
    portfolioSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${schema["@type"]}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
