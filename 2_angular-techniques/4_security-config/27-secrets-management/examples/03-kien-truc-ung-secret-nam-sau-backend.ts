// ❌ key nằm trong client
this.http.post('https://api.openai.com/v1/chat', { prompt }, {
  headers: { Authorization: `Bearer ${environment.openAiKey}` },
});

// ✅ gọi endpoint trung gian của mình — key ở server
this.http.post('/api/chat', { prompt });
