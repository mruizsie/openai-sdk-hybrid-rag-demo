import { corpus, type CorpusDoc } from './corpus';

export type RetrievalMode = 'lexical' | 'semantic' | 'hybrid';

export type SearchHit = {
  id: string;
  title: string;
  snippet: string;
  lexicalScore: number;
  semanticScore: number;
  finalScore: number;
};

const stopWords = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'how', 'in', 'is', 'it', 'of', 'on', 'or', 'that', 'the', 'to', 'what', 'with', 'you'
]);

const semanticAliases: Record<string, string[]> = {
  outage: ['incident', 'downtime', 'failure'],
  incident: ['outage', 'failure', 'triage'],
  retry: ['backoff', 'retries'],
  errors: ['failure', 'issues', 'exceptions'],
  search: ['retrieve', 'lookup', 'find'],
  semantic: ['meaning', 'similarity'],
  lexical: ['keyword', 'exact'],
};

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !stopWords.has(t));
}

function expandSemanticTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    const aliases = semanticAliases[token] ?? [];
    for (const alias of aliases) {
      expanded.add(alias);
    }
  }
  return [...expanded];
}

function lexicalScore(query: string, doc: CorpusDoc): number {
  const docText = `${doc.title} ${doc.body}`.toLowerCase();
  const qTokens = tokenize(query);
  if (qTokens.length === 0) {
    return 0;
  }

  let matches = 0;
  for (const token of qTokens) {
    if (docText.includes(token)) {
      matches += 1;
    }
  }

  return matches / qTokens.length;
}

function semanticScore(query: string, doc: CorpusDoc): number {
  const qTokens = expandSemanticTokens(tokenize(query));
  const dTokens = new Set(tokenize(`${doc.title} ${doc.body}`));

  if (qTokens.length === 0 || dTokens.size === 0) {
    return 0;
  }

  let overlap = 0;
  for (const t of qTokens) {
    if (dTokens.has(t)) {
      overlap += 1;
    }
  }

  return overlap / new Set(qTokens).size;
}

export function chooseRetrievalMode(query: string): RetrievalMode {
  const q = query.toLowerCase();

  if (/doc-\d+|error\s+429|5xx|"[^"]+"/.test(q)) {
    return 'lexical';
  }

  if (/explain|overview|meaning|similar|concept/.test(q)) {
    return 'semantic';
  }

  return 'hybrid';
}

export function searchCorpus(query: string, topK = 3): {
  mode: RetrievalMode;
  hits: SearchHit[];
} {
  const mode = chooseRetrievalMode(query);

  const scored = corpus.map((doc) => {
    const l = lexicalScore(query, doc);
    const s = semanticScore(query, doc);

    let final = 0;
    if (mode === 'lexical') {
      final = l;
    } else if (mode === 'semantic') {
      final = s;
    } else {
      final = 0.5 * l + 0.5 * s;
    }

    return {
      id: doc.id,
      title: doc.title,
      snippet: doc.body.slice(0, 120),
      lexicalScore: Number(l.toFixed(3)),
      semanticScore: Number(s.toFixed(3)),
      finalScore: Number(final.toFixed(3)),
    };
  });

  const hits = scored
    .filter((hit) => hit.finalScore > 0)
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, topK);

  return { mode, hits };
}
