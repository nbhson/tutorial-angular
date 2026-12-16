// MINH HỌA CODE SAI — KHÔNG SỬ DỤNG (nửa ❌): sau nửa SAI là nửa ✅ ĐÚNG — tham khảo đối chiếu, đừng chạy nguyên file
// AfterRenderRef là object có method destroy(), không phải cleanup function — README mục "Return value: AfterRenderRef — không phải cleanup function"

// ❌ SAI — AfterRenderRef không phải function, gọi trực tiếp sẽ TypeError
const cleanup = afterRender(() => { /* ... */ });
cleanup();

// ✅ ĐÚNG — hủy đăng ký qua method destroy()
const ref = afterRender(() => { /* ... */ });
// ... khi muốn dừng callback:
ref.destroy();
