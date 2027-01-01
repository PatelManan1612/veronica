"use client";

import { useState } from "react";
import { publicMcpUrl } from "../site";
import { Icon, type IconName } from "./icon";

const clients = ["OpenCode", "Claude Code", "VS Code", "Cursor", "Windsurf", "Codex CLI", "Claude Desktop", "HTTP"] as const;
type Client = (typeof clients)[number];
const clientIcons: Record<Client, IconName> = {
  OpenCode: "terminal",
  "Claude Code": "activity",
  "VS Code": "code",
  Cursor: "cursor",
  Windsurf: "globe",
  "Codex CLI": "terminal",
  "Claude Desktop": "book",
  HTTP: "globe",
};

function example(client: Client) {
  const endpoint = publicMcpUrl;
  if (client === "OpenCode") return JSON.stringify({ mcp: { veronica: { type: "remote", url: endpoint, enabled: true } } }, null, 2);
  if (client === "Claude Code") return "claude mcp add --transport http veronica " + endpoint;
  if (client === "VS Code") return JSON.stringify({ servers: { veronica: { type: "http", url: endpoint } } }, null, 2);
  if (client === "Cursor") return JSON.stringify({ mcpServers: { veronica: { url: endpoint } } }, null, 2);
  if (client === "Windsurf") return JSON.stringify({ mcpServers: { veronica: { serverUrl: endpoint } } }, null, 2);
  if (client === "Codex CLI") return "codex mcp add veronica --url " + endpoint;
  if (client === "Claude Desktop") return JSON.stringify({ mcpServers: { veronica: { command: "npx", args: ["-y", "mcp-remote", endpoint] } } }, null, 2);
  return endpoint;
}

const labels: Record<Client, string> = {
  OpenCode: "OPENCODE CONFIG",
  "Claude Code": "TERMINAL COMMAND",
  "VS Code": "VS CODE MCP CONFIG",
  Cursor: "CURSOR MCP CONFIG",
  Windsurf: "WINDSURF MCP CONFIG",
  "Codex CLI": "TERMINAL COMMAND",
  "Claude Desktop": "CLAUDE DESKTOP CONFIG",
  HTTP: "MCP ENDPOINT",
};

export function ConnectionGuide() {
  const [client, setClient] = useState<Client>("OpenCode");
  const [status, setStatus] = useState("");
  const code = example(client);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied to clipboard");
    } catch {
      setStatus("Copy unavailable. Select the text below to copy it.");
    }
  }

  return (
    <div className="guide">
      <div className="client-options" aria-label="Choose a client">
        {clients.map(item => <button type="button" key={item} aria-pressed={client === item} onClick={() => { setClient(item); setStatus(""); }}><Icon name={clientIcons[item]}/> {item}</button>)}
      </div>
      <div className="guide-panel">
        <div className="guide-header"><span className="index">{labels[client]}</span><button className="copy" type="button" onClick={copy}><Icon name={status === "Copied to clipboard" ? "check" : "copy"}/> {status === "Copied to clipboard" ? "Copied" : "Copy"}</button></div>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p className="copy-status" role="status">{status}</p>
      </div>
      {client === "OpenCode" && <p>Add this entry to your project's <code>opencode.json</code> and restart OpenCode. Merge the <code>mcp</code> section with your existing configuration.</p>}
      {client === "Claude Code" && <p>Run the command in your terminal, then open Claude Code and check the connected servers with <code>/mcp</code>.</p>}
      {client === "VS Code" && <p>Add this to <code>.vscode/mcp.json</code> in your workspace (or your user MCP settings), then start the server from the MCP panel in VS Code.</p>}
      {client === "Cursor" && <p>Add this to <code>.cursor/mcp.json</code> (project) or your global Cursor MCP settings, then reload Cursor.</p>}
      {client === "Windsurf" && <p>Add this to your Windsurf MCP config file (<code>mcp_config.json</code>), then refresh MCP servers in Windsurf.</p>}
      {client === "Codex CLI" && <p>Run the command in your terminal, then start Codex and confirm the server is listed in MCP settings.</p>}
      {client === "Claude Desktop" && <p>Add this to your Claude Desktop config file, then restart Claude Desktop. This uses <code>mcp-remote</code> to bridge the hosted HTTP endpoint (Node.js required).</p>}
      {client === "HTTP" && <p>Use this URL in any MCP client that supports Streamable HTTP. The endpoint accepts MCP POST requests.</p>}
    </div>
  );
}
