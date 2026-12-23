import { SITE_URL } from "../lib/site";

// One-page portfolio: a single URL. Add entries here if more pages are added.
export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
