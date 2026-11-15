import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { ProofStrip, Programs } from "@/components/landing/Programs";
import { Pricing } from "@/components/landing/Pricing";
import { Results } from "@/components/landing/Results";
import { About, HowItWorks, FAQ, FinalCTA } from "@/components/landing/About";
import { Footer } from "@/components/landing/Footer";
import { getSiteUrl, getStructuredData, SITE_METADATA } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const siteUrl = getSiteUrl();
    const ogImageUrl = `${siteUrl}${SITE_METADATA.ogImage}`;
    const canonicalUrl = `${siteUrl}/`;

    return {
      meta: [
        // Standard Search Engine Tags
        { title: SITE_METADATA.title },
        { name: "description", content: SITE_METADATA.description },
        { name: "keywords", content: SITE_METADATA.keywords },
        { name: "author", content: SITE_METADATA.author },
        {
          name: "robots",
          content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },

        // Open Graph / Facebook / LinkedIn / WhatsApp / iMessage / Discord
        { property: "og:site_name", content: SITE_METADATA.siteName },
        { property: "og:title", content: SITE_METADATA.title },
        { property: "og:description", content: SITE_METADATA.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:locale", content: SITE_METADATA.locale },
        { property: "og:image", content: ogImageUrl },
        { property: "og:image:secure_url", content: ogImageUrl },
        { property: "og:image:type", content: SITE_METADATA.ogImageType },
        { property: "og:image:width", content: SITE_METADATA.ogImageWidth },
        { property: "og:image:height", content: SITE_METADATA.ogImageHeight },
        { property: "og:image:alt", content: SITE_METADATA.ogImageAlt },

        // Twitter / X Cards
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: SITE_METADATA.twitterHandle },
        { name: "twitter:creator", content: SITE_METADATA.twitterHandle },
        { name: "twitter:title", content: SITE_METADATA.title },
        { name: "twitter:description", content: SITE_METADATA.description },
        { name: "twitter:image", content: ogImageUrl },
        { name: "twitter:image:alt", content: SITE_METADATA.ogImageAlt },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
    };
  },
  component: Index,
});

function Index() {
  const siteUrl = getSiteUrl();
  const structuredData = getStructuredData(siteUrl);

  return (
    <>
      {/* Schema.org Structured Data (JSON-LD) for rich search engine snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Nav />
      <main>
        <Hero />
        <ProofStrip />
        <Programs />
        <Pricing />
        <Results />
        <About />
        <HowItWorks />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
