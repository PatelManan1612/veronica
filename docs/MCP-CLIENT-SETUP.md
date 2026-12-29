# MCP client setup

## Stdio

Build and install the package from its project directory with `npm install -g .`. For clients that accept a command and arguments, use:

```json
{
  "mcpServers": {
    "veronica": {
      "command": "veronica",
      "args": []
    }
  }
}
```

Client configuration locations and supported primitives vary. If the client cannot find the command, use the full path to the installed executable. The SDK stdio smoke test verifies initialization, tool invocation and resource reading.

## HTTP

Run `npm start` after building. Clients with Streamable HTTP support can connect to `http://127.0.0.1:3000/api/mcp`, or to the hosted endpoint in `server.json`. The server negotiates 2026-07-28 (single JSON response per request) and falls back to stateless 2025-era requests.

Clients that support `io.modelcontextprotocol/skills` see the 11 VERONICA skills natively (`skills/list`, `skills/get`, `skill://` resources). OpenCode exposes them as `veronica:<skill-id>` with digest pinning; Claude Code v2.1.331+ and claude.ai connectors v2.1.347+ load them through the Skills extension. Older clients can use `list_engineering_skills` and `get_engineering_skill` instead.

The SDK client and `SkillsClient` are covered by automated tests. Client support for individual MCP primitives varies.

## OpenCode

Run `npm run build` in the VERONICA project. Add the following to your OpenCode configuration. On Windows the global file is usually `%USERPROFILE%\.config\opencode\opencode.json`. A project configuration can also live in `opencode.json` at the project root. Merge the entry with any existing settings.

For OpenCode V2

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "veronica": {
        "type": "local",
        "command": ["node", "D:\\Personal\\veronica\\dist\\src\\cli.js"]
      }
    }
  }
}
```

For OpenCode V1, place the same server object directly under `mcp` and set `enabled` to `true`.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "veronica": {
      "type": "local",
      "command": ["node", "D:\\Personal\\veronica\\dist\\src\\cli.js"],
      "enabled": true
    }
  }
}
```

Run `opencode mcp list` to check the connection. In OpenCode, ask it to use VERONICA's `get_master_rules` or `get_task_guidance` tool, or invoke a skill such as `veronica:design-tests`. OpenCode starts the server automatically.

See the [OpenCode MCP documentation](https://opencode.ai/docs/mcp-servers/) and [V1 documentation](https://opencode.ai/v1/docs/mcp-servers/).
