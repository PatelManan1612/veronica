import type { MetadataRoute } from "next";
import { skills, updates } from "../web/content";
import { publicSiteUrl } from "../web/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/skills", "/manual", "/connect", "/updates"].map(path => ({ url: publicSiteUrl + path })),
    ...skills.map(skill => ({ url: publicSiteUrl + "/skills/" + skill.id })),
    ...updates.map(update => ({ url: publicSiteUrl + "/updates/" + update.slug })),
  ];
}

