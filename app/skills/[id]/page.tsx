import Link from "next/link";
import { notFound } from "next/navigation";
import { skills } from "../../../web/content";
import { pageMetadata, publicMcpUrl } from "../../../web/site";
import { PageIntro } from "../../../web/components/page-intro";
import { SkillHologram } from "../../../web/components/skill-hologram";
import { Icon } from "../../../web/components/icon";

export function generateStaticParams() {
  return skills.map(skill => ({ id: skill.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const skill = skills.find(item => item.id === id);
  if (!skill) notFound();
  return pageMetadata("/skills/" + skill.id, skill.name, skill.description);
}

export default async function SkillDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const skill = skills.find(item => item.id === id);
  if (!skill) notFound();
  const skillUri = "skill://" + skill.id + "/SKILL.md";
  return (
    <article className="shell inner-page article">
      <Link className="text-link" href="/skills"><Icon name="arrow-left"/> All skills</Link>
      <PageIntro model="skills" eyebrow={skill.category + " / " + skill.id} title={skill.name} hologram={<SkillHologram skillId={skill.id}/>}>{skill.description}</PageIntro>
      <div className="article-body">
        <h2>What it does</h2>
        <p>{skill.summary}. Each skill provides a step-by-step workflow with worked examples and a checklist-driven verification approach, backed by specific engineering rulebook files.</p>
        <h2>Bound rulebook files</h2>
        <p>Your agent should load these rules before executing the workflow so its decisions follow the same standards:</p>
        <div className="manual-list skill-rules">
          {skill.rules.map(rule => <div className="manual-row" key={rule}><code>{rule}</code></div>)}
        </div>
        <h2>Use it through MCP</h2>
        <p>The skill is served natively at <code>{skillUri}</code> via <code>skills/list</code> and <code>resources/read</code>. Any MCP client can also load it with the classic tool:</p>
        <pre><code>{'get_engineering_skill({ id: "' + skill.id + '" })'}</code></pre>
        <p>Connected to the hosted server at <code>{publicMcpUrl}</code>. Not connected yet? <Link className="text-link" href="/connect"><Icon name="connect"/> Follow the connection guide <Icon name="arrow-right"/></Link></p>
        <h2>Try a prompt like this</h2>
        <pre><code>{skill.example}</code></pre>
      </div>
      <div className="manual-actions">
        <Link className="button primary" href="/connect"><Icon name="connect"/> Connect your agent <Icon name="arrow-right"/></Link>
        <Link className="button secondary" href="/manual"><Icon name="book"/> Usage manual</Link>
      </div>
    </article>
  );
}
