<img src="skills/meet-tomorrow-ai/assets/mt-logo-large.png" width="64" alt="Meet Tomorrow AI">

# Meet Tomorrow AI · 公开报价助手

[**官网指南与演示 · 1080p**](https://meettomorrowai.com/skill) · [alicehore91-glitch/meet-tomorrow-ai](https://github.com/alicehore91-glitch/meet-tomorrow-ai)

[English](README.md) · [简体中文](README.zh-CN.md) · [在 Glama 查看服务详情](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai)

![Node](https://img.shields.io/badge/Node.js-24-334155) ![MCP](https://img.shields.io/badge/MCP-stdio-B85D3B) [![MIT](https://img.shields.io/badge/license-MIT-216953)](LICENSE) [![Meet Tomorrow AI on Glama](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai/badges/score.svg)](https://glama.ai/mcp/servers/alicehore91-glitch/meet-tomorrow-ai)

**在编辑器里对比 ChatGPT Plus 和 Pro 各档的公开参考价，保留币种、支付方式和查询时间。**

这是遇见明天 AI 的独立只读版。演示展示完整产品。此版本只查询公开目录，无需登录，不采集或上传账号凭据，不创建订单。

## 从源码安装

建议使用 Node.js 24。在已审核的仓库根目录运行一行命令。安装后请保留源码目录。

~~~sh
npm install --global . --offline --ignore-scripts --no-audit --no-fund
~~~

先用 <code>meet-tomorrow-prices --help</code> 离线检查，再按需运行 <code>meet-tomorrow-prices prices --json</code> 查询。也可以免安装运行 <code>node bin/mt.mjs prices --json</code>。

## 在喜欢的工具里提问

将 [Skill 文件夹](skills/meet-tomorrow-ai) 放入宿主的技能目录，保留文件夹名。Codex 可放在项目的 .agents/skills 下，Claude Code 可放在 .claude/skills 下。重新载入技能，确认宿主能找到命令。

| 宿主 | 示例 | 权限与入口 |
| --- | --- | --- |
| Codex | @Meet Tomorrow AI 比较 Plus 和 Pro 的参考价 | 在支持 @ 的界面选中技能，或在技能列表中选择。只需执行命令和访问公开目录，无需默认开启 Full Access。 |
| Antigravity（AGY） | 对比当前在售的 Pro 各档 | 导入技能或连接下方工具后自然语言提问。 |
| Claude Code | 按币种列出 Plus 的价格 | 技能加载后自然语言提问，按需批准命令。 |
| Cursor / Cherry Studio | 用 list_offers 比较当前报价 | 配置本地 stdio 工具。 |

## 三步连接 MCP

1. 在宿主环境运行帮助命令，确认可执行文件路径。
2. 在支持 mcpServers 的客户端合并以下配置。表单界面分别填写 command 和 args。找不到命令时用绝对路径。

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

3. 重新加载并检查工具列表。应只有 <code>list_offers</code>。传入 <code>{}</code> 查询全部，或传入 <code>{"plan":"plus","pay":"alipay"}</code> 筛选。

## 隐私与数据路径

~~~text
技能 / MCP 宿主 → 本地进程（内存） → HTTPS GET → 遇见明天 AI 公开目录
              ← 仅报价和状态字段 ← 校验与提取 ← 公开响应
~~~

客户端不写查询历史，不读剪贴板。服务可见网络元数据，宿主可能记录工具结果。请勿发送账号材料。详见 [安全说明](SECURITY.md)。

## 常见问题

**这是锁定价格吗？** 都是遇见明天 AI 的展示价，与 OpenAI 无隶属关系。不同币种分开比较。observedAt 是查询时间（毫秒）。

**结果不全怎么办？** partial 为 true 时标明缺项，稍后重查。空列表只说明没有匹配结果。不要推算缺失金额。

**可以离线运行吗？** npm test 与工具发现可离线运行。获取实时数据需要联网。此版本没有账号检测和支付功能。

[MIT 许可](LICENSE)
