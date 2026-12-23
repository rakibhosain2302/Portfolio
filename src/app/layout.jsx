import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import heroImg from "../assets/hero.webp";
import { SITE_URL, site } from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Rakib",
    lastName: "Hosain",
    url: "/",
    siteName: `${site.name} Portfolio`,
    title: site.shortTitle,
    description: site.description,
    locale: "en_US",
    // image comes from app/opengraph-image.jsx
  },
  twitter: {
    card: "summary_large_image",
    title: site.shortTitle,
    description: site.description,
  },
  robots: {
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
  // icons come from app/favicon.ico, app/icon.svg and app/apple-icon.png
  // Google Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION on Vercel
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export const viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

/* Structured data: who this site is about, and the site itself */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: site.name,
      url: SITE_URL,
      image: `${SITE_URL}${heroImg.src}`,
      jobTitle: site.jobTitle,
      description: site.description,
      email: `mailto:${site.email}`,
      telephone: site.phone,
      worksFor: { "@type": "Organization", name: site.company },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressCountry: site.location.countryCode,
      },
      alumniOf: site.education.map((name) => ({ "@type": "CollegeOrUniversity", name })),
      knowsAbout: site.knowsAbout,
      sameAs: site.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${site.name} Portfolio`,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: site.title,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Browser extensions (e.g. ColorZilla adds cz-shortcut-listen) inject
          attributes into <body> before React hydrates — ignore those. */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
