"use client";

import { useState } from "react";
import { publicMcpUrl } from "../site";
import { Icon, type IconName } from "./icon";

const clients = ["OpenCode", "Claude Code", "HTTP"] as const;
type Client = (typeof clients)[number];
const clientIcons: Record<Client, IconName> = { OpenCode: "terminal", "Claude Code": "activity", HTTP: "globe" };

function example(client: Client) {
  const endpoint = publicMcpUrl;
  if (client === "OpenCode") {
    return JSON.stringify({ mcp: { veronica: { type: "remote", url: endpoint, enabled: true } } }, null, 2);
  }
  if (client === "Claude Code") return "claude mcp add --transport http veronica " + endpoint;
  return endpoint;
}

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
        <div className="guide-header"><span className="index">{client === "OpenCode" ? "OPENCODE CONFIG" : client === "Claude Code" ? "TERMINAL COMMAND" : "MCP ENDPOINT"}</span><button className="copy" type="button" onClick={copy}><Icon name={status === "Copied to clipboard" ? "check" : "copy"}/> {status === "Copied to clipboard" ? "Copied" : "Copy"}</button></div>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p className="copy-status" role="status">{status}</p>
      </div>
      {client === "OpenCode" && <p>Add this entry to your project’s <code>opencode.json</code> and restart OpenCode. Merge the <code>mcp</code> section with your existing configuration.</p>}
      {client === "Claude Code" && <p>Run the command in your terminal, then open Claude Code and check the connected servers with <code>/mcp</code>.</p>}
      {client === "HTTP" && <p>Use this URL in an MCP client that supports Streamable HTTP. The endpoint accepts MCP POST requests.</p>}
    </div>
  );
}

