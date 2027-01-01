import Link from "next/link";
import { ConnectionGuide } from "../../web/components/connection-guide";
import { pageMetadata, repositoryUrl } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata("/connect", "Connect", "Connect OpenCode, Claude Code, VS Code, Cursor, Windsurf, Codex CLI, Claude Desktop, or any HTTP MCP client to VERONICA.");

export default function ConnectPage() {
  return (
    <div className="shell inner-page narrow">
      <PageIntro model="connect" eyebrow="Connect" title="Connect your agent">Add the hosted VERONICA MCP server to your editor or agent. Pick your client below and copy the config.</PageIntro>
      <ConnectionGuide/>
      <section className="article-body">
        <h2>After connecting</h2>
        <p>Ask your agent to list VERONICA's engineering skills, then load one for the task you are working on (for example, <code>design-tests</code> for a feature that needs verification).</p>
        <div className="manual-actions"><Link className="text-link" href="/manual"><Icon name="book"/> Usage manual <Icon name="arrow-right"/></Link><a className="text-link" href={repositoryUrl}><Icon name="github"/> Source code <Icon name="external"/></a></div>
      </section>
    </div>
  );
}
