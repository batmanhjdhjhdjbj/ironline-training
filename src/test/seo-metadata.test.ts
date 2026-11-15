import { describe, expect, it } from "vitest";
import { getSiteUrl, SITE_METADATA, getStructuredData } from "@/lib/seo";

describe("SEO & Social Metadata", () => {
  it("resolves default site URL to https://ironlinetraining.com", () => {
    const url = getSiteUrl();
    expect(url).toMatch(/^https:\/\//);
    expect(url).toContain("ironlinetraining.com");
  });

  it("contains all required Open Graph and Twitter constants", () => {
    expect(SITE_METADATA.title).toBe("IRONLINE Training — Coach-Built Strength Programs");
    expect(SITE_METADATA.ogImage).toBe("/og-image.jpg");
    expect(SITE_METADATA.ogImageWidth).toBe("1200");
    expect(SITE_METADATA.ogImageHeight).toBe("630");
    expect(SITE_METADATA.twitterHandle).toBe("@ironlinetraining");
    expect(SITE_METADATA.themeColor).toBe("#0A0A0A");
  });

  it("generates valid Schema.org JSON-LD structured data with programs", () => {
    const siteUrl = "https://ironlinetraining.com";
    const structuredData = getStructuredData(siteUrl);

    expect(structuredData["@context"]).toBe("https://schema.org");
    expect(Array.isArray(structuredData["@graph"])).toBe(true);

    const organization = structuredData["@graph"].find((item) =>
      Array.isArray(item["@type"])
        ? item["@type"].includes("Organization")
        : item["@type"] === "Organization",
    );
    expect(organization).toBeDefined();
    expect(organization?.name).toBe("IRONLINE Training");

    const programsList = structuredData["@graph"].find((item) => item["@type"] === "ItemList");
    expect(programsList).toBeDefined();
    expect(programsList?.itemListElement.length).toBeGreaterThanOrEqual(3);
  });
});
