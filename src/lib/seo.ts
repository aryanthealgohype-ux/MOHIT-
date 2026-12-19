/** Search and social settings. Facts come from content/profile.ts; nothing here is invented. */
import { contact, industries, services, works } from "@/content/profile";

// The live address. NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is picked up by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "")).replace(/\/$/, "");
export const baseUrl = siteUrl || "http://localhost:3000";

export const siteName = "Mohit Anand | Creative Studio";
export const title = "Mohit Anand | Photographer & Cinematographer in Delhi NCR";
export const description =
  "Mohit Anand is a creative producer in Delhi NCR for event photography, cinematography, video editing, graphic design and corporate event production.";

export const keywords = [
  "Mohit Anand",
  "creative producer Delhi NCR",
  "photographer in Delhi NCR",
  "event photographer Delhi",
  "corporate event photography Delhi NCR",
  "cinematographer in Delhi",
  "event videographer Delhi NCR",
  "corporate video production Delhi",
  "video editor in Delhi",
  "graphic designer Delhi NCR",
  "conference photography India",
  "exhibition photography Delhi",
  "product launch videography",
  "social media video content",
  "creative studio Delhi",
];

/** Shown on the page and described to search engines, so both always match. */
export const faqs = [
  { q: "Who is Mohit Anand?", a: "Mohit Anand is a creative producer, photographer, cinematographer, video editor and visual storyteller based in Delhi NCR, India." },
  { q: "Which services does Mohit Anand offer?", a: `${services.map((s) => s.title).join(", ")}.` },
  { q: "What kinds of events does Mohit Anand work on?", a: `${industries.map((i) => i.title).join(", ")}.` },
  { q: "Where is Mohit Anand based?", a: "Delhi NCR, India." },
  { q: "How can I start a project?", a: "Use the collaboration form on this page to share your event or idea." },
];

const personId = `${baseUrl}/#mohit`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${baseUrl}/#website`, url: baseUrl, name: siteName, description, inLanguage: "en-IN", publisher: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: "Mohit Anand",
      url: baseUrl,
      image: `${baseUrl}/opengraph-image.jpg`,
      jobTitle: "Creative Producer",
      description,
      worksFor: { "@type": "Organization", name: "Awesome Entertainment Pvt. Ltd." },
      birthPlace: { "@type": "Place", name: "Malout, Punjab, India" },
      homeLocation: { "@type": "Place", name: "Delhi NCR, India" },
      knowsAbout: services.map((s) => s.title),
      sameAs: [contact.instagram, contact.linkedin, contact.youtube].filter(Boolean),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${baseUrl}/#studio`,
      name: siteName,
      url: baseUrl,
      image: works.slice(0, 5).map((w) => `${baseUrl}${w.image.src}`),
      logo: `${baseUrl}/icon-512.png`,
      description,
      founder: { "@id": personId },
      address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
      areaServed: ["Delhi", "New Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad"],
      ...(contact.email && { email: contact.email }),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Creative services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
      },
    },
    { "@type": "FAQPage", "@id": `${baseUrl}/#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};
