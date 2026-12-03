import { auditWorkflow, repairWorkflow } from './validator.mjs';

export function processWorkflows(input = {}) {
  const rawList = Array.isArray(input.workflows) && input.workflows.length > 0
    ? input.workflows
    : [
        '```json\n{"name":"Broken AI Lead Flow","nodes":[{"name":"Hook","type":"n8n-nodes-base.webhook","parameters":{}},{"name":"GPT","type":"n8n-nodes-base.chatGpt","parameters":{"apiKey":"sk-proj-EXAMPLE9876543210ABCDEFGHIJK","prompt":"Score {{ $json.company }}"}}],"connections":{"Hook":{"main":[[{"node":"GPT","type":"main","index":0}]]}}}\n```'
      ];

  const mode = input.mode === 'audit' ? 'audit' : 'repair';
  const addRetries = input.addRetries !== false;
  const results = [];

  for (let index = 0; index < rawList.length; index++) {
    const raw = rawList[index];
    const before = auditWorkflow(raw, { addRetries });
    const repairedRes = mode === 'repair' ? repairWorkflow(raw, { addRetries }) : null;
    const after = repairedRes?.repaired ? auditWorkflow(repairedRes.repaired, { addRetries }) : before;

    results.push({
      index,
      workflowName: repairedRes?.repaired?.name || before.graph?.nodes?.[0]?.name || `Workflow ${index + 1}`,
      mode,
      okBefore: before.ok,
      okAfter: after.ok,
      healthScoreBefore: before.healthScore,
      healthScoreAfter: after.healthScore,
      fixesCount: repairedRes?.fixesApplied?.length || 0,
      fixesApplied: repairedRes?.fixesApplied || [],
      issuesBefore: before.issues,
      issuesAfter: after.issues,
      stats: after.stats,
      repairedWorkflow: mode === 'repair' ? repairedRes?.repaired || null : undefined
    });
  }
  return results;
}
