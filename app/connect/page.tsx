import { ConnectionGuide } from "../../web/components/connection-guide";
import { pageMetadata, repositoryUrl } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata("/connect", "Connect", "Connect OpenCode, Claude Code or an HTTP MCP client to VERONICA.");

export default function ConnectPage() {
  return (
    <div className="shell inner-page narrow">
      <PageIntro model="connect" eyebrow="GET STARTED" title="Connect your agent">Choose a client to connect to the public VERONICA MCP server.</PageIntro>
      <ConnectionGuide/>
      <section className="article-body">
        <h2>Try it out</h2>
        <p>Once connected, ask your agent to list VERONICA’s engineering skills, then request the <code>design-tests</code> skill for a feature you’re working on.</p>
        <a className="text-link" href={repositoryUrl}><Icon name="github"/> View repository <Icon name="external"/></a>
      </section>
    </div>
  );
}

