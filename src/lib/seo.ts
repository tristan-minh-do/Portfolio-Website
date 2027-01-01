import type { Metadata } from "next";

const siteConfig = {
  name: "DesigNetwork",
  description:
    "Design portfolio of Tristan Do, a multidisciplinary designer and full-stack developer in Ottawa building products through industrial design, development, and AI tools.",
  // Override in production via NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aceternity.com",
  ogImage: "/logo.webp",
  twitter: "@thisistris.tan",
};

/** Used when a page passes a path but no description of its own. */
const descriptionsByPath: Record<string, string> = {
  "/": siteConfig.description,
  "/contact":
    "Contact Tristan Do about design, development, and product work. Based in Ottawa, open to remote work and relocation.",
  "/about/designer":
    "About Tristan Do, a multidisciplinary designer and developer combining industrial design with full-stack product work.",
  "/about/vision":
    "Design vision and visual direction from Tristan Do's portfolio.",
  "/about/work":
    "How Tristan Do works across design, development, and product delivery.",
  "/projects/productDes":
    "Product and industrial design case studies by Tristan Do, including Urborist, Roll Well, and Pulse.",
  "/projects/productDes/urborist":
    "Urborist is a modular green-wall system that turns existing building façades into living ecosystems.",
  "/projects/productDes/rollWell":
    "Roll Well is a human-powered system designed to support traditional Maasai boma construction.",
  "/projects/productDes/pulse":
    "Pulse is a product design case study focused on a clearer interface and a simpler workflow.",
  "/projects/devAI":
    "AI and software projects by Tristan Do, including VibeData, Dandelion, and Product Shot Studio.",
  "/projects/devAI/vibeData":
    "VibeData is a business intelligence platform connecting customer, transaction, and attendance data for Vibe Salsa.",
  "/projects/devAI/dandelion":
    "Dandelion is product design and UI work for digital experiences in blockchain, gaming, and user experience.",
  "/projects/devAI/blenderPlugin":
    "Product Shot Studio is a Blender plugin for product visualization and procedural material creation.",
  "/projects/webDev":
    "Web development work by Tristan Do, including the Phase One Ottawa site for creative education programs.",
  "/auth": "Sign in to Tristan Do's portfolio platform for companies and hiring individuals.",
  "/miscellaneous": "A working collection of interface experiments.",
};

export interface GetSEOOptions {
  /** Page specific title. Rendered as `${title} | ${siteName}`. Omit for the site default. */
  title?: string;
  description?: string;
  /** Path of the page, e.g. "/pricing". Used for the canonical URL and og:url. */
  path?: string;
  /** Absolute or root relative OG / Twitter image. */
  image?: string;
  keywords?: string[];
  /** Set to true to keep the page out of search engines. */
  noIndex?: boolean;
}

/**
 * Builds a complete Next.js `Metadata` object (title, description, canonical,
 * Open Graph, Twitter, robots, etc.) from a few page level inputs so every page
 * exposes consistent, SEO ready metadata.
 */
export function getSEO({
  title,
  description,
  path = "/",
  image = siteConfig.ogImage,
  keywords,
  noIndex = false,
}: GetSEOOptions = {}): Metadata {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const resolvedDescription =
    description ?? descriptionsByPath[path] ?? siteConfig.description;
  const url = new URL(path, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description: resolvedDescription,
    applicationName: siteConfig.name,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
      creator: siteConfig.twitter,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
