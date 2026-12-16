// Tóm lược API `responseType` trên HttpResponse/HttpErrorResponse — trích từ shape thật
// của @angular/common/http từ Angular 21.0.0 (commit #63043). README mục "Mục này về cái gì?".
// File tham khảo, KHÔNG phải demo chạy được: dấu `...` thay cho các field sẵn có của
// HttpResponseBase (status, headers, ...).
//
// Hay nhầm: 5 nhãn 'basic' | 'cors' | 'opaque' | 'opaqueredirect' | 'error' là Response.type
// theo Fetch spec — KHÔNG phải kiểu body ('json' | 'text' | ...) dù trùng tên `responseType`.
//
// Đọc tiếp: 01-/02-tai-sao-can-thay-oi.ts (before/after) và
// 03-component-debug-cors-bang-responsetype.ts (demo chẩn đoán CORS) —
// nhớ bật withFetch() thì field mới khác undefined (mục "Điều kiện tiên quyết" trong README).

// @angular/common/http — từ v21.0.0
class HttpResponseBase {
  ...
  /**
   * The type of response returned by the backend.
   * Chỉ có giá trị khi dùng Fetch backend (`withFetch()`);
   * với XHR backend (mặc định ở v21) → `undefined`.
   */
  responseType?: ResponseType; // 'basic' | 'cors' | 'opaque' | 'opaqueredirect' | 'error'
}
