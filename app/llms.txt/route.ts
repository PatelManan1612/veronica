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
    "- [Connection guide](" + publicSiteUrl + "/connect)",
    "- MCP Streamable HTTP endpoint: " + publicMcpUrl,
    "- [Repository](" + repositoryUrl + ")",
    "",
    "## Resources",
    "",
    "- [Engineering skills](" + publicSiteUrl + "/skills)",
    "- [Updates](" + publicSiteUrl + "/updates)",
    "- MCP tools include list_engineering_skills, get_engineering_skill, list_rules and get_rule.",
    "",
    "## Skill IDs",
    "",
    ...skills.map(skill => "- " + skill.id + ": " + skill.summary),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

