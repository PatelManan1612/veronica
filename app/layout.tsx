import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { publicSiteUrl, repositoryUrl } from "../web/site";
import { Icon } from "../web/components/icon";
import { Sparks } from "../web/components/sparks";
import "./styles/globals.css";
import "./styles/hologram.css";
import "./styles/glass.css";

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title: { default: "VERONICA — Engineering rules and skills for coding agents", template: "%s | VERONICA" },
  description: "An open-source MCP server that serves an engineering rulebook and reusable skills to AI coding agents.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Sparks />
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="shell nav">
            <Link className="brand" href="/" aria-label="VERONICA home">
              <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M6 8h7l5 15 5-15h7L20 29h-4L6 8Z" fill="currentColor"/><path d="M16 8h5l-3 8-2-8Z" fill="currentColor"/></svg></span>
              <span>VERONICA</span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/skills"><Icon name="skills"/> Skills</Link>
              <Link href="/manual"><Icon name="book"/> Manual</Link>
              <Link href="/updates"><Icon name="updates"/> Updates</Link>
              <Link href="/connect"><Icon name="connect"/> Connect</Link>
            </nav>
            <a className="repo-link" href={repositoryUrl}><Icon name="github"/> GitHub <Icon name="external"/></a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="shell footer-inner">
            <span>VERONICA <span className="muted">/ Engineering rulebook and skills</span></span>
            <div><Link href="/connect"><Icon name="connect"/> Connect</Link><Link href="/manual"><Icon name="book"/> Manual</Link><Link href="/updates"><Icon name="updates"/> Updates</Link><a href={repositoryUrl}><Icon name="github"/> Repository <Icon name="external"/></a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
