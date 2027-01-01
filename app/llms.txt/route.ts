import { skills } from "../../web/content";
import { publicMcpUrl, publicSiteUrl, repositoryUrl } from "../../web/site";

export function GET() {
  const body = [
    "# VERONICA",
    "",
    "> A TypeScript MCP server providing engineering rulebook guidance and reusable agent skills.",
    "",
    "## Connect",
    "",
    "- [Usage manual (routes, workflow, scenarios)](" + publicSiteUrl + "/manual)",
    "- [Connection guide](" + publicSiteUrl + "/connect)",
    "- MCP Streamable HTTP endpoint: " + publicMcpUrl,
    "- [Repository](" + repositoryUrl + ")",
    "",
    "## Resources",
    "",
    "- [Engineering skills](" + publicSiteUrl + "/skills)",
    "- [Updates](" + publicSiteUrl + "/updates)",
    "- MCP protocol: 2026-07-28 with the io.modelcontextprotocol/skills extension (skills/list, skills/get, resources/read, resources/directory/read).",
    "- Native skills are published at skill://<skill-id>/SKILL.md with SHA-256 digests and supporting files.",
    "- Each skill binds specific rulebook files (MASTER.md plus rules/*.md); read rules/SKILL-RULE-BINDINGS.md and load the listed rules via get_rule before executing a skill.",
    "- Legacy MCP tools: list_modules, get_rulebook_overview, get_master_rules, list_rules, get_rule, search_rules, get_task_guidance, get_rulebook_version, list_engineering_skills, get_engineering_skill.",
    "- MCP resources: veronica://platform/info, veronica://rulebook/overview, veronica://skills/index, veronica://skills/<skill-id>.",
    "- MCP prompts: plan_task, engineering_task.",
    "",
    "## Skill IDs",
    "",
    ...skills.map(skill => "- " + skill.id + ": " + skill.description + " [details: " + publicSiteUrl + "/skills/" + skill.id + "]"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

