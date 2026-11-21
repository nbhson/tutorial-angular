{
  name: 'greet',                        // tên tool duy nhất (bắt buộc unique)
  description: 'Greets the agent.',     // mô tả cho AI agent biết khi nào nên gọi
  inputSchema: {                        // JSON Schema mô tả tham số đầu vào
    type: 'object',
    properties: {}
  },
  execute: (args) => ({                 // callback xử lý khi agent gọi
    content: [{ type: 'text', text: '...' }]
  })
}
