// Dán vào DevTools console TRƯỚC khi load app (hoặc qua init script)
const tools = [];
navigator.modelContext = {
  registerTool: (tool, { signal }) => {
    tools.push(tool.name);
    console.log('WebMCP registered:', tool.name);
    signal.addEventListener('abort', () => {
      const i = tools.indexOf(tool.name);
      if (i !== -1) tools.splice(i, 1);
      console.log('WebMCP unregistered (auto-cleanup):', tool.name);
    });
    return Promise.resolve();
  },
};
