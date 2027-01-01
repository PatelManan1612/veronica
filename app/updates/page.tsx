import Link from "next/link";
import { updates } from "../../web/content";
import { pageMetadata } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata("/updates", "Updates", "Release notes and project updates for VERONICA.");

export default function UpdatesPage() {
  return (
    <div className="shell inner-page">
      <PageIntro model="updates" eyebrow="Updates" title="Release notes">Changes to the VERONICA server, rulebook, skills, and website.</PageIntro>
      <div className="update-list">
        {updates.map(update => <Link className="update-card" key={update.slug} href={"/updates/" + update.slug}>
          <span className="tag">{update.label}{update.version ? " · " + update.version : ""}</span>
          <div><h2>{update.title}</h2><p>{update.summary}</p></div>
          <span className="card-arrow"><Icon name="arrow-right"/></span>
        </Link>)}
      </div>
    </div>
  );
}
