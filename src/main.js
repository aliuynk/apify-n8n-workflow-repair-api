import { Actor } from 'apify';
import { processWorkflows } from './core.js';

await Actor.init();
try {
  const input = (await Actor.getInput()) || {};
  const results = processWorkflows(input);
  for (const item of results) {
    try {
      await Actor.pushData(item, 'workflow-repaired');
    } catch {
      await Actor.pushData(item);
    }
  }
} finally {
  await Actor.exit();
}
