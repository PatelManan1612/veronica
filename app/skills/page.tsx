import Link from "next/link";
import { skills } from "../../web/content";
import { pageMetadata } from "../../web/site";
import { PageIntro } from "../../web/components/page-intro";
import { Icon } from "../../web/components/icon";

export const metadata = pageMetadata("/skills", "Engineering skills", "Browse 11 engineering skills served by VERONICA over MCP, each with a workflow, checklist, and linked rulebook files.");

export default function SkillsPage() {
  return (
    <div className="shell inner-page">
      <PageIntro model="skills" eyebrow="Skills" title="Engineering skills">Eleven task-focused skills your agent can load over MCP. Each skill includes a workflow, a worked example, a verification checklist, and the rulebook files it depends on.</PageIntro>
      <div className="catalog">
        {skills.map((skill, i) => (
          <Link className="skill-card" href={"/skills/" + skill.id} key={skill.id}>
            <div className="card-meta"><span className="tag">{skill.category}</span><span className="index">{String(i + 1).padStart(2, "0")}</span></div>
            <h2>{skill.name}</h2><p>{skill.summary}</p>
            <div className="skill-card-foot"><code>{skill.id}</code><span className="card-arrow"><Icon name="arrow-right"/></span></div>
          </Link>
        ))}
      </div>
      <div className="callout"><p>Clients that support the MCP Skills extension can read these at <code>skill://&lt;skill-id&gt;/SKILL.md</code>. Other MCP clients can call <code>get_engineering_skill</code> with any ID shown above.</p><div className="manual-actions"><Link className="text-link" href="/manual"><Icon name="book"/> Usage manual <Icon name="arrow-right"/></Link><Link className="text-link" href="/connect"><Icon name="connect"/> Connection guide <Icon name="arrow-right"/></Link></div></div>
    </div>
  );
}
