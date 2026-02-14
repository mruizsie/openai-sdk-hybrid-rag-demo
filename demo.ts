import { searchCorpus } from './hybridSearch';

const queries = [
  'Find exact details for error 429 handling',
  'Explain the concept of hybrid retrieval',
  'How should we handle incident failures in API operations?',
];

for (const q of queries) {
  const result = searchCorpus(q, 3);
  console.log('\nQuery:', q);
  console.log('Mode:', result.mode);
  console.log('Hits:', result.hits.map((h) => `${h.id}(${h.finalScore})`).join(', ') || 'none');
}
