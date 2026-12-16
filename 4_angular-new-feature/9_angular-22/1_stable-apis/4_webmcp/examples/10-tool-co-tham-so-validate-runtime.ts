provideExperimentalWebMcpTools([
  {
    name: 'searchCatalog',
    description: 'Searches the product catalog.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {type: 'string', description: 'Search keywords'},
        maxResults: {type: 'number', description: 'Max number of results'},
      },
      required: ['query'],
      additionalProperties: false,
    },
    execute: (args) => {
      // Angular KHÔNG tự validate input — phải kiểm tra ở runtime
      const {query, maxResults} = args as {query: string; maxResults?: number};

      const results = searchProducts(query, maxResults ?? 10);
      return {content: [{type: 'text', text: JSON.stringify(results)}]};
    },
  },
]);
