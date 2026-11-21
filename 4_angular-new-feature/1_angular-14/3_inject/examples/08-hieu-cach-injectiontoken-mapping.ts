// ── Tạo token ──
// new InjectionToken<T>('description')
//                         ↑ chuỗi này CHỈ dùng để debug (hiện trong error messages)
//                           KHÔNG liên quan gì đến giá trị được inject

export const API_URL = new InjectionToken<string>('apiUrl');
//                          'apiUrl' ← chỉ là description, KHÔNG phải giá trị

// Thậm chí có thể bỏ trống:
export const API_URL_2 = new InjectionToken<string>('');
// Hoặc mô tả bất kỳ:
export const API_URL_3 = new InjectionToken<string>('This is the backend API url');
