import { programs } from "@/data/programs";

/**
 * Resolves the primary site URL dynamically based on environment,
 * falling back to the production domain.
 */
export function getSiteUrl(): string {
  const envUrl =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
    (typeof process !== "undefined" &&
      (process.env?.VITE_SITE_URL ||
        process.env?.VERCEL_PROJECT_PRODUCTION_URL ||
        process.env?.VERCEL_URL));

  if (envUrl) {
    const formatted = envUrl.startsWith("http") ? envUrl : `https://${envUrl}`;
    return formatted.replace(/\/+$/, "");
  }

  return "https://ironlinetraining.com";
}

export const SITE_METADATA = {
  title: "IRONLINE Training — Coach-Built Strength Programs",
  siteName: "IRONLINE Training",
  tagline: "Stop Guessing. Start Training.",
  description:
    "Structured, coach-built strength programs by Coach Mo Reyes, CSCS. Follow anywhere — gym, garage, or on the road. 30-day money-back guarantee.",
  keywords:
    "strength training, Coach Mo Reyes, CSCS, workout programs, progressive overload, powerlifting, bodybuilding, athletic conditioning, garage gym workout, Foundation, Forge, Apex",
  author: 'Marcus "Coach Mo" Reyes',
  twitterHandle: "@ironlinetraining",
  themeColor: "#0A0A0A",
  ogImage: "/og-image.jpg",
  ogImageAlt: "IRONLINE Training — Stop Guessing. Start Training. Coach-built strength programs.",
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageType: "image/jpeg",
  locale: "en_US",
} as const;

export function getStructuredData(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "SportsActivityLocation"],
        "@id": `${siteUrl}/#organization`,
        name: SITE_METADATA.siteName,
        url: siteUrl,
        logo: `${siteUrl}/icon-512.png`,
        image: `${siteUrl}${SITE_METADATA.ogImage}`,
        description: SITE_METADATA.description,
        founder: {
          "@type": "Person",
          name: SITE_METADATA.author,
          jobTitle: "Certified Strength and Conditioning Specialist (CSCS)",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "500",
          bestRating: "5",
          worstRating: "1",
        },
        sameAs: [
          "https://instagram.com/ironlinetraining",
          "https://youtube.com/@ironlinetraining",
          "https://tiktok.com/@ironlinetraining",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#programs`,
        name: "IRONLINE Training Programs",
        itemListElement: programs.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: `${p.name} Strength Program`,
            description: `${p.forWho} ${p.weeks}-week program, ${p.daysPerWeek} days/week.`,
            offers: {
              "@type": "Offer",
              price: p.price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${siteUrl}/#program-${p.id}`,
            },
          },
        })),
      },
    ],
  };
}
