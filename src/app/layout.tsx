import type { Metadata, Viewport } from "next";
import { Mona_Sans, Martian_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { recognition } from "@/content/profile";
import "./globals.css";

/* One variable family does all the talking; its width axis gives data its
   own voice without reaching for a monospace. */
const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

/* Literal code only. Not preloaded: it never sets the page's main text, so
   on a slow connection it should not compete with Mona Sans and the CSS. */
const mono = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const title = "Kushal Yarlagadda — AI full-stack developer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s — Kushal Yarlagadda",
  },
  description: site.description,
  keywords: [
    "Kushal Yarlagadda",
    "AI full-stack developer",
    "software engineer",
    "AI engineer",
    "multi-agent systems",
    "LangGraph",
    "agentic workflows",
    "legacy code analysis",
    "legacy code mining",
    "legacy system modernization",
    "codebase documentation",
    "full-stack engineer",
    "Angular",
    "FastAPI",
    "Spring Boot",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${site.url}/writing/rss.xml` },
  },
  openGraph: {
    title,
    description: site.now,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.now,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1020" },
  ],
};

/* Runs before first paint. Only an explicit choice is stored; without one,
   the CSS follows the system setting live. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/* Structured data: how search and answer engines learn what the person does,
   not just the job title. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "AI Full-Stack Developer",
  description: site.description,
  knowsAbout: [
    "Multi-agent LLM systems",
    "LangGraph",
    "LLM observability",
    "Legacy code analysis",
    "Legacy system modernization",
    "Mainframe and DB2 systems",
    "Full-stack web development",
    "Angular",
    "FastAPI",
    "Spring Boot",
    "Data engineering",
    "Computer vision",
    "Spiking neural networks",
  ],
  worksFor: { "@type": "Organization", name: site.employer },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Amrita Vishwa Vidyapeetham" },
    {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology Madras",
      alternateName: "IIT Madras",
    },
  ],
  /* Each certification with its verification page, so a crawler can check it rather than trust it. */
  hasCredential: recognition
    .filter((r) => r.kind === "Certification")
    .flatMap((r) =>
      (r.links ?? []).map((link) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: r.what === "Anthropic Claude Certified" ? `Claude Certified ${link.label}` : r.what,
        url: link.href,
      })),
    ),
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${mona.variable} ${mono.variable}`}
      /* smooth for in-page jumps, but Next switches it off for route
         changes, so a new page always opens at its top */
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
