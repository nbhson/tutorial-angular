// manifest thay vì hardcode — deploy "version registry" như một JSON tĩnh
await initFederation('/assets/federation-manifest.json');
// federation-manifest.json: { "mfe1": "https://cdn.example.com/mfe1/remoteEntry.json" }
