import { run } from '@openai/agents';
import agent from './index';

async function main() {
  const query = process.argv.slice(2).join(' ').trim();

  if (!process.env.OPENAI_API_KEY) {
    console.error('Missing OPENAI_API_KEY environment variable.');
    process.exit(1);
  }

  if (!query) {
    console.error('Usage: npm run dev -- "Your query here"');
    process.exit(1);
  }

  const result = await run(agent, query);
  console.log(result.finalOutput);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
