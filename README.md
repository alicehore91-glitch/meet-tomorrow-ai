<img src="skills/meet-tomorrow-ai/assets/mt-logo-large.png" width="64" alt="Meet Tomorrow AI">

# Meet Tomorrow AI · Plan comparison

[**Guide and demo · 1080p**](https://meettomorrowai.com/skill) · [alicehore91-glitch/meet-tomorrow-ai](https://github.com/alicehore91-glitch/meet-tomorrow-ai)

[English](README.md) · [简体中文](README.zh-CN.md) · [View the server on Glama](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai)

![Node](https://img.shields.io/badge/Node.js-24-334155) ![MCP](https://img.shields.io/badge/MCP-stdio-B85D3B) [![MIT](https://img.shields.io/badge/license-MIT-216953)](LICENSE) [![Meet Tomorrow AI on Glama](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai/badges/score.svg)](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai)

**Compare public ChatGPT Plus and Pro offers inside your editor, with currencies, payment methods and a timestamp for each lookup.**

This independent Meet Tomorrow AI client reads the public catalog. The video shows the broader product. This edition requires no login, sends no account credentials and cannot place orders.

## Install from source

Use Node.js 24 in a reviewed checkout. Run one line from its root and keep the directory in place.

~~~sh
npm install --global . --offline --ignore-scripts --no-audit --no-fund
~~~

Check <code>meet-tomorrow-prices --help</code> offline. Run <code>meet-tomorrow-prices prices --json</code> for a live lookup. To skip installation, use <code>node bin/mt.mjs prices --json</code>.

## Ask in your editor

Copy the [Skill folder](skills/meet-tomorrow-ai) into your host's skills directory, keeping its name. Use .agents/skills in a Codex project or .claude/skills in a Claude Code project. Reload skills and make sure the command is on the host's PATH.

| Host | Try asking | Access |
| --- | --- | --- |
| Codex | @Meet Tomorrow AI Compare Plus and Pro offers | Select the skill via @ where supported or the skills menu. Allow command execution and catalog access. Full Access is unnecessary by default. |
| Antigravity (AGY) | Which Pro tiers are listed today? | Ask naturally after importing the skill or connecting the tool. |
| Claude Code | Group Plus prices by currency | Ask naturally once the skill is loaded. Approve the command as needed. |
| Cursor / Cherry Studio | Compare current offers with list_offers | Connect a local stdio tool. |

## MCP in three steps

1. Run the help command in your host environment to locate the executable.
2. Merge this entry into clients using mcpServers, or enter command and args in the corresponding fields. Use an absolute executable path if needed.

~~~json
{
  "mcpServers": {
    "meet-tomorrow-ai": {
      "command": "meet-tomorrow-prices",
      "args": ["mcp"]
    }
  }
}
~~~

3. Reload and inspect the tool list. Expect only <code>list_offers</code>. Pass <code>{}</code> for all offers or <code>{"plan":"plus","pay":"alipay"}</code> to narrow a lookup.

## Privacy by design

~~~text
Skill / MCP host → local process (memory) → HTTPS GET → public Meet Tomorrow AI catalog
                 ← prices and status only ← projection ← public response
~~~

No clipboard reads or local lookup history. The service sees network metadata and hosts may retain tool output. Keep account information out of prompts. Read the [security notes](SECURITY.md).

## FAQ

**Are prices locked?** These are indicative Meet Tomorrow AI listings. This project is independent of OpenAI. Compare like currencies and use observedAt for the lookup time in milliseconds.

**Why are rows missing?** If partial is true, flag incomplete data and try again later. An empty list means no matches. Never infer missing amounts.

**Can I use it offline?** npm test and tool discovery work offline. Current offers require network access. Account checks and payments are outside this edition.

[MIT license](LICENSE)
