# n8n AI-Workflow Linter & JSON Auto-Repair API

Deterministically validates and auto-repairs broken **ChatGPT / Claude / LLM-generated `n8n` workflow JSONs** into clean, import-ready `.json` graphs — built for **AI agents, MCP clients, and automation agencies**.

## What It Fixes Deterministically
1. **Markdown & Prose Wrapper Stripping:** Cleans `\`\`\`json ... \`\`\`` fences and trailing commas.
2. **21+ Hallucinated Node Aliases:** Automatically upgrades `n8n-nodes-base.openAi`, `chatGpt`, `claude`, `httpRequests`, `slackPost`, `gmailSend`, deprecated `function` (`functionCode` → `jsCode`), and `cron` to official current node types & `typeVersion`s.
3. **Missing UUIDs & Webhook IDs:** Populates missing node UUIDs and `webhookId` + `parameters.path` on Webhook triggers.
4. **Unprefixed Expression Repair:** Prepends missing `=` to `"{{ $json... }}"` parameters so n8n evaluates expressions instead of sending literal braces.
5. **Broken Edge Pruning & Case Matching:** Fixes casing mismatches and removes dangling `connections` references.
6. **Secret Redaction & Retry Hardening:** Detects leaked `sk-`, `ghp_`, `xoxb-` tokens and replaces them with `={{ $env.* }}`, while adding `retryOnFail: true` to HTTP Request nodes.

## Example Input
```json
{
  "mode": "repair",
  "addRetries": true,
  "workflows": [
    "{\"name\":\"Broken Flow\",\"nodes\":[{\"name\":\"Hook\",\"type\":\"n8n-nodes-base.webhook\",\"parameters\":{}},{\"name\":\"GPT\",\"type\":\"n8n-nodes-base.chatGpt\",\"parameters\":{\"prompt\":\"Summarize {{ $json.text }}\"}}],\"connections\":{\"Hook\":{\"main\":[[{\"node\":\"GPT\",\"type\":\"main\",\"index\":0}]]}}}"
  ]
}
```

## Example Output Item
```json
{
  "index": 0,
  "workflowName": "Broken Flow",
  "okBefore": false,
  "okAfter": true,
  "healthScoreBefore": 10,
  "healthScoreAfter": 100,
  "fixesCount": 7,
  "repairedWorkflow": { "name": "Broken Flow", "nodes": [], "connections": {} }
}
```

## Pricing (Pay Per Event)
- **`workflow-repaired`**: `$0.01` per audited/repaired workflow JSON (`$10` per `1,000` workflows). Zero proxy overhead.
