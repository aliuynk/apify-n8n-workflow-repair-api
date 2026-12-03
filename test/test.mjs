import assert from 'node:assert/strict';
import { processWorkflows } from '../src/core.js';

const results = processWorkflows({ mode: 'repair', addRetries: true });
assert.equal(results.length, 1);
const r = results[0];
assert.equal(r.okBefore, false, 'Expected broken workflow to fail initial audit');
assert.equal(r.okAfter, true, 'Expected repaired workflow to pass audit cleanly');
assert.equal(r.healthScoreAfter, 100, `Expected score 100, got ${r.healthScoreAfter}`);
assert.equal(JSON.stringify(r.repairedWorkflow).includes('sk-proj-'), false, 'Secret must be redacted');
console.log('PASS n8n-workflow-repair-api', {
  beforeScore: r.healthScoreBefore,
  afterScore: r.healthScoreAfter,
  fixesCount: r.fixesCount
});
