import type { MetadataRoute } from "next";
import { updates } from "../web/content";
import { publicSiteUrl } from "../web/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/skills", "/connect", "/updates"].map(path => ({ url: publicSiteUrl + path })),
    ...updates.map(update => ({ url: publicSiteUrl + "/updates/" + update.slug })),
  ];
}

