# openai-sdk-hybrid-rag-demo

Minimal TypeScript demo showing a key hybrid RAG pattern:

- Agent decides **when** to search.
- Search tool decides **how** to search (lexical vs semantic vs hybrid).

## What this demonstrates
- `search_knowledge_base` tool picks retrieval mode at runtime per query.
- `get_document` fetches full documents by id.
- The policy stays in the tool layer, not in prompt-only logic.

## Retrieval logic
- `lexical`: exact-match oriented (ids, quoted text, specific codes)
- `semantic`: meaning-oriented (conceptual/"explain" style queries)
- `hybrid`: combined scoring by default

## Files
- `hybridSearch.ts`: mode selection + scoring
- `corpus.ts`: mock corpus and `getDocument`
- `index.ts`: agent + tools
- `cli.ts`: OpenAI-backed CLI run
- `demo.ts`: local mode-selection demo without API calls

## Run
```bash
npm install
npm run demo

export OPENAI_API_KEY="your_api_key"
npm run dev -- "How should we retry 5xx responses?"
```
