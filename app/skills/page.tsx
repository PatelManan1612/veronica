import Link from "next/link";
import { skills } from "../../web/content";
import { pageMetadata } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata("/skills", "Engineering skills", "Explore reusable engineering workflows for AI agents.");

export default function SkillsPage() {
  return (
    <div className="shell inner-page">
      <PageIntro model="skills" eyebrow="SKILL LIBRARY" title="Engineering skills">Explore focused workflows for new projects and ongoing changes. Retrieve any skill through the MCP server.</PageIntro>
      <div className="catalog">
        {skills.map((skill, i) => (
          <article className="skill-card" key={skill.id}>
            <div className="card-meta"><span className="tag">{skill.category}</span><span className="index">{String(i + 1).padStart(2, "0")}</span></div>
            <h2>{skill.name}</h2><p>{skill.summary}</p><code>{skill.id}</code>
          </article>
        ))}
      </div>
      <div className="callout"><p>Agents with MCP skills support discover these at <code>skill://&lt;skill-id&gt;/SKILL.md</code>. Older clients can call <code>get_engineering_skill</code> with a skill ID above.</p><Link className="text-link" href="/connect"><Icon name="connect"/> Connection guide <Icon name="arrow-right"/></Link></div>
    </div>
  );
}

