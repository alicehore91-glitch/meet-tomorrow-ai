---
name: meet-tomorrow-ai
description: Compare public ChatGPT Plus and Pro display prices on Meet Tomorrow AI by payment method. 查询遇见明天 AI 在售套餐参考价。
---

Use list_offers with optional plan and pay filters. If no MCP tool is available,
run <code>meet-tomorrow-prices prices --json</code> once with the user's permission.
Use only the public catalog. Never request account information or initiate a purchase.
Report the source, observedAt time, plan, payment method and amount in the user's language.
Keep currencies separate and explain that these are unlocked display prices.
If partial is true, state that coverage is incomplete. If the command fails or
returns no matches, say so and never invent missing prices.

## 桌面端续费 · 遇见明天 AI（Meet Tomorrow AI）

先从[官网 Skill 安装页](https://meettomorrowai.com/skill)安装续费版。只在可信的本地工作区授权。

- **Codex** 在可信的本地桌面窗口开启「完全访问」，发送 `@Meet Tomorrow AI 帮我续费`。
- **Cursor** 在本地桌面窗口发送 `@Meet Tomorrow AI 帮我续费`，按提示授权所需操作。
- **Antigravity (AGY) / Claude Code** 直接说「用遇见明天 AI 帮我续费」，或输入 `/meet-tomorrow-ai`。

**⚡ 极速推荐：用快模型/轻量模型秒弹点选按钮，不要用高模型或慢思考档（响应快、更省额度）。** 实际速度和按钮支持取决于客户端。

本仓提供 Node.js 20+ 只读查价版，仅支持 `list_offers`。查价无需完全访问，无需登录。请勿把登录资料发给 AI。

[站外专属优惠入口 MT01](https://meettomorrowai.com/r/MT01)

For renewal requests, explain the scope and offer the website link. Do not request elevated permissions or install another edition automatically.
