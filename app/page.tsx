import Link from "next/link";
import { Orbit } from "../web/components/orbit";
import { skills, updates } from "../web/content";
import { pageMetadata } from "../web/site";
import { Icon } from "../web/components/icon";

export const metadata = pageMetadata("/", "VERONICA — Engineering context for AI agents", "Explore VERONICA’s TypeScript MCP server, engineering rulebook and reusable agent skills.");

export default function Home() {
  const latest = updates[0];
  return (
    <div className="shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="signal"/> MCP ENGINEERING PLATFORM</div>
          <h1>Engineering context<br/><em>for AI agents.</em></h1>
          <p>Give your agents a shared foundation for planning, building and reviewing software. Explore the rulebook and reusable skills through one MCP server.</p>
          <div className="actions">
            <Link className="button primary" href="/connect"><Icon name="connect"/> Connect to VERONICA <Icon name="arrow-right"/></Link>
            <Link className="button secondary" href="/skills"><Icon name="skills"/> Explore skills</Link>
          </div>
        </div>
        <Orbit/>
      </section>
      <section className="feature-strip" aria-label="Platform capabilities">
        <div><span className="index">01 / FOUNDATION</span><h2>Engineering Rulebook</h2><p>Shared guidance for new and existing projects.</p></div>
        <div><span className="index">02 / WORKFLOWS</span><h2>{skills.length} Engineering Skills</h2><p>Focused workflows your agent can retrieve and apply.</p></div>
        <div><span className="index">03 / CONNECTION</span><h2>One MCP Server</h2><p>Connect your agent to the hosted HTTP endpoint.</p></div>
      </section>
      <section className="home-updates">
        <div className="section-heading"><div><div className="eyebrow">NEWSROOM</div><h2>Latest update</h2></div><Link className="text-link" href="/updates"><Icon name="updates"/> All updates <Icon name="arrow-right"/></Link></div>
        <Link className="update-card" href={"/updates/" + latest.slug}>
          <span className="tag">{latest.label} · {latest.version}</span>
          <div><h3>{latest.title}</h3><p>{latest.summary}</p></div>
          <span className="card-arrow"><Icon name="arrow-right"/></span>
        </Link>
      </section>
    </div>
  );
}

