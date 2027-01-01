import Link from "next/link";
import { Orbit } from "../web/components/orbit";
import { skills, updates } from "../web/content";
import { pageMetadata } from "../web/site";
import { Icon } from "../web/components/icon";

export const metadata = pageMetadata("/", "VERONICA — Engineering rules and skills for coding agents", "VERONICA is an open-source MCP server that serves an engineering rulebook and reusable skills to AI coding agents.");

export default function Home() {
  const latest = updates[0];
  return (
    <div className="shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="signal"/> Open-source MCP server</div>
          <h1>Engineering rules and skills<br/><em>for coding agents.</em></h1>
          <p>VERONICA serves an engineering rulebook and {skills.length} task-specific skills over MCP. Connect it to your editor or agent to pull in practical guidance while you plan, build, and review software.</p>
          <div className="actions">
            <Link className="button primary" href="/connect"><Icon name="connect"/> Connect to VERONICA <Icon name="arrow-right"/></Link>
            <Link className="button secondary" href="/skills"><Icon name="skills"/> Browse skills</Link>
          </div>
        </div>
        <Orbit/>
      </section>
      <section className="feature-strip" aria-label="What VERONICA provides">
        <div><span className="index">01 / Rulebook</span><h2>Engineering rulebook</h2><p>Markdown rules covering design, frontend, backend, APIs, data, security, testing, performance, delivery, and docs.</p></div>
        <div><span className="index">02 / Skills</span><h2>{skills.length} engineering skills</h2><p>Step-by-step workflows with worked examples, checklists, and links to the relevant rules.</p></div>
        <div><span className="index">03 / Access</span><h2>Hosted or local</h2><p>Use the public HTTP MCP endpoint, or run the <code>veronica</code> stdio server locally from the package.</p></div>
      </section>
      <section className="home-updates">
        <div className="section-heading"><div><div className="eyebrow">Project updates</div><h2>Latest release</h2></div><Link className="text-link" href="/updates"><Icon name="updates"/> All updates <Icon name="arrow-right"/></Link></div>
        <Link className="update-card" href={"/updates/" + latest.slug}>
          <span className="tag">{latest.label}{latest.version ? " · " + latest.version : ""}</span>
          <div><h3>{latest.title}</h3><p>{latest.summary}</p></div>
          <span className="card-arrow"><Icon name="arrow-right"/></span>
        </Link>
      </section>
    </div>
  );
}

