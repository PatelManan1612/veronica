import Link from "next/link";
import { apiRoutes, mcpSurface, scenarios, usageSteps, webRoutes } from "../../web/manual-content";
import { pageMetadata, publicMcpUrl } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata(
  "/manual",
  "Manual",
  "How to connect to VERONICA, load skills and rules, and use them in real projects.",
);

export default function ManualPage() {
  return (
    <div className="shell inner-page manual-page">
      <PageIntro model="manual" eyebrow="Manual" title="Using VERONICA">
        How to connect an agent, which routes exist, what the MCP server exposes, and how to apply a skill and its rules to a real project.
      </PageIntro>

      <div className="manual-toc">
        <Link href="#routes"><Icon name="globe"/> Routes</Link>
        <Link href="#mcp-surface"><Icon name="layers"/> MCP surface</Link>
        <Link href="#workflow"><Icon name="terminal"/> Workflow</Link>
        <Link href="#scenarios"><Icon name="skills"/> Examples</Link>
      </div>

      <section className="manual-section" id="routes">
        <div className="eyebrow"><Icon name="globe"/> Routes</div>
        <h2>Website and HTTP routes</h2>
        <p className="manual-lead">The website documents the project. Your agent connects to <code>/api/mcp</code>.</p>
        <div className="manual-grid">
          {webRoutes.map(route => (
            <div className="manual-card" key={route.path}>
              <code>{route.path}</code>
              <p>{route.purpose}</p>
            </div>
          ))}
        </div>
        <h3>API and machine-readable routes</h3>
        <div className="manual-grid">
          {apiRoutes.map(route => (
            <div className="manual-card" key={route.path}>
              <code>{route.path}</code>
              <span className="tag">{route.method}</span>
              <p>{route.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="manual-section" id="mcp-surface">
        <div className="eyebrow"><Icon name="layers"/> MCP surface</div>
        <h2>What the server exposes</h2>
        <p className="manual-lead">Hosted endpoint: <code>{publicMcpUrl}</code>. Skills are available through the MCP Skills extension and also through regular tools/resources for clients that do not support that extension.</p>
        {mcpSurface.map(group => (
          <div className="manual-group" key={group.group}>
            <h3>{group.group}</h3>
            <div className="manual-list">
              {group.items.map(item => (
                <div className="manual-row" key={item.name}>
                  <code>{item.name}</code>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="manual-section" id="workflow">
        <div className="eyebrow"><Icon name="terminal"/> Workflow</div>
        <h2>Using a skill in a project</h2>
        <p className="manual-lead">You do not paste rules into prompts. The agent loads the skill it needs, reads the bound rule files, and applies the workflow to your codebase.</p>
        <div className="manual-steps">
          {usageSteps.map(item => (
            <article className="manual-step" key={item.step}>
              <div className="card-meta"><span className="index">{item.step}</span><span className="tag">Step</span></div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <pre><code>{item.code}</code></pre>
            </article>
          ))}
        </div>
      </section>

      <section className="manual-section" id="scenarios">
        <div className="eyebrow"><Icon name="skills"/> Examples</div>
        <h2>Example tasks</h2>
        <p className="manual-lead">Practical prompts you can adapt, with the skills and rule files they load.</p>
        <div className="manual-steps">
          {scenarios.map((scenario, i) => (
            <article className="manual-step" key={scenario.title}>
              <div className="card-meta"><span className="index">{String(i + 1).padStart(2, "0")}</span><span className="tag">Example</span></div>
              <h3>{scenario.title}</h3>
              <p className="manual-prompt-label">Prompt</p>
              <pre><code>{scenario.prompt}</code></pre>
              <p><strong>Skills:</strong> {scenario.skills.join(", ")}</p>
              <p><strong>Rules:</strong> {scenario.rules.join(", ")}</p>
              <p className="manual-outcome">{scenario.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="callout">
        <p>Next step: connect your client, then ask it to load a skill for the task you are working on.</p>
        <div className="manual-actions">
          <Link className="button primary" href="/connect"><Icon name="connect"/> Connect your agent <Icon name="arrow-right"/></Link>
          <Link className="button secondary" href="/skills"><Icon name="skills"/> Browse skills</Link>
        </div>
      </div>
    </div>
  );
}
