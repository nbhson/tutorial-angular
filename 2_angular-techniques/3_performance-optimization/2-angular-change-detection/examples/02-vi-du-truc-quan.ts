// ❌ Mutate object — OnPush không phát hiện (reference không đổi)
this.user.name = 'Tên mới';

// ✅ Tạo reference mới — Angular phát hiện và render lại
this.user = { ...this.user, name: 'Tên mới' };
// hoặc với immutable update qua service/store: state = { ...state, user: newUser }
