declareExperimentalWebMcpTool({
  name: 'get_temperature',
  description: 'Đọc nhiệt độ hiện tại',
  inputSchema: {type: 'object', properties: {}},
  execute: () => ({
    content: [{type: 'text', text: `Hiện tại ${this.temperature()}°C`}]
    // ↑ đọc thẳng signal — AI trả lời ĐÚNG giá trị thật, không đoán
  })
});
