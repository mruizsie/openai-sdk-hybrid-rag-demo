import { Agent, tool } from '@openai/agents';
import { z } from 'zod';
import { getDocument } from './corpus';
import { searchCorpus } from './hybridSearch';

const searchTool = tool({
  name: 'search_knowledge_base',
  description:
    'Search the knowledge base. This tool automatically chooses lexical, semantic, or hybrid retrieval.',
  parameters: z.object({
    query: z.string(),
    topK: z.number().int().min(1).max(5).default(3),
  }),
  execute: async ({ query, topK }) => {
    return searchCorpus(query, topK);
  },
});

const getDocumentTool = tool({
  name: 'get_document',
  description: 'Get a full document by id returned from search.',
  parameters: z.object({
    id: z.string(),
  }),
  execute: async ({ id }) => {
    return {
      document: getDocument(id),
    };
  },
});

const agent = new Agent({
  name: 'Hybrid RAG Demo Assistant',
  instructions:
    'Use search_knowledge_base for retrieval and get_document when you need full detail from a specific result. Explain which retrieval mode was selected by the tool when relevant.',
  tools: [searchTool, getDocumentTool],
});

export default agent;
