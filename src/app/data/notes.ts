export interface Note {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  body: string[];
}

export const notes: Note[] = [
  {
    id: 'conflicting-evidence',
    tag: 'AlchemAI · Agents',
    title: 'When sources disagree: conflict adjudication in a RAG agent',
    excerpt:
      'Most RAG demos assume retrieved passages agree. Real corpora don’t. Here’s how AlchemAI handles that without inventing an answer.',
    readTime: '3 min',
    body: [
      'Every retrieved chunk in AlchemAI carries an evidence ID. Before the model writes anything, the agent runs a sufficiency check: is there enough evidence to answer? If not, it resolves entities and issues follow-up queries.',
      'When two passages contradict each other, such as two dates or two figures for the same thing, the adjudication step sets them side by side and records which one it trusts and why, instead of quietly averaging them in the prose.',
      'The loop is capped at four iterations. Without that bound, an agent that keeps “finding more context” can burn tokens indefinitely while getting no closer to an answer.',
      'Finally, every citation in the answer is checked against the evidence IDs that were actually supplied. Anything pointing elsewhere is rejected, and if generation fails outright, a deterministic fallback returns the strongest evidence with its sources rather than a guess.',
    ],
  },
  {
    id: 'hybrid-retrieval',
    tag: 'Retrieval · Search',
    title: 'Why BM25 still earns its place next to embeddings',
    excerpt:
      'Dense vectors are great at meaning and surprisingly bad at exact names and codes. Hybrid search covers both.',
    readTime: '2 min',
    body: [
      'Semantic search finds passages that mean the same thing as the query, even with different words. It struggles with exact tokens: product codes, surnames, error strings, version numbers.',
      'BM25 is the opposite. It is blunt about meaning but precise on rare, exact terms. Running both and merging the results gives recall that neither achieves alone.',
      'Merging is the tricky part, because cosine similarity and BM25 scores aren’t on the same scale. Reciprocal-rank fusion sidesteps that by using only each document’s rank in each list, summing 1 / (k + rank).',
      'The fused list is then reranked, and only the top five passages reach the model. Fewer, better passages make answers more grounded and citations easier to verify.',
    ],
  },
];
