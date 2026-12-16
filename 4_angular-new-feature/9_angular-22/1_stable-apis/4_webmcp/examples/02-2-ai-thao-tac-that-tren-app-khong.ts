declareExperimentalWebMcpTool({
  name: 'set_temperature',
  description: 'Đặt nhiệt độ mục tiêu',
  inputSchema: {
    type: 'object',
    properties: { value: { type: 'number' } },
    required: ['value']
  },
  execute: ({ value }) => {
    this.temperature.set(value);  // ← cập nhật signal THẬT
    return { content: [{type: 'text', text: 'Đã đặt thành công'}] };
  }
});
