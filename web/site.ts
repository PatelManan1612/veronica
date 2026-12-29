import type { Metadata } from "next";

// The deployed address remains the public URL until the JS.ORG request is approved.
export const publicSiteUrl = "https://veronica-lovat.vercel.app";
export const publicMcpUrl = publicSiteUrl + "/api/mcp";
export const repositoryUrl = "https://github.com/PatelManan1612/veronica";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, publicSiteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "VERONICA", type: "website" },
  };
}
