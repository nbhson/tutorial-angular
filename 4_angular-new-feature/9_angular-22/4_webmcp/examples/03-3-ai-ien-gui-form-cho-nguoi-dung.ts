readonly userForm = form(this.model, (f) => {
  required(f.firstName, {message: 'Thiếu tên'});
  required(f.lastName, {message: 'Thiếu họ'});
}, {
  experimentalWebMcpTool: {
    name: 'registerUser',
    description: 'Đăng ký user mới'
  },
  submission: { action: async (v) => { /* gửi lên server */ } }
});
