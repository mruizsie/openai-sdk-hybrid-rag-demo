export type CorpusDoc = {
  id: string;
  title: string;
  body: string;
};

export const corpus: CorpusDoc[] = [
  {
    id: 'doc-1',
    title: 'Lexical Search Notes',
    body: 'Lexical retrieval uses exact keyword matching. It is great for ids, product names, and precise phrases.',
  },
  {
    id: 'doc-2',
    title: 'Semantic Retrieval Intro',
    body: 'Semantic retrieval compares meaning with vector-like similarity. It helps when wording differs from the source text.',
  },
  {
    id: 'doc-3',
    title: 'Hybrid RAG Strategy',
    body: 'Hybrid retrieval combines lexical and semantic scores, then reranks to improve both recall and precision.',
  },
  {
    id: 'doc-4',
    title: 'Incident Response Runbook',
    body: 'For outage triage, collect logs, identify impacted services, and provide a status update every 30 minutes.',
  },
  {
    id: 'doc-5',
    title: 'API Error Handling Guide',
    body: 'Treat 429 and 5xx as retryable with backoff. Validate 4xx input errors and surface user-friendly messages.',
  },
];

export function getDocument(id: string): CorpusDoc | null {
  return corpus.find((doc) => doc.id === id) ?? null;
}
