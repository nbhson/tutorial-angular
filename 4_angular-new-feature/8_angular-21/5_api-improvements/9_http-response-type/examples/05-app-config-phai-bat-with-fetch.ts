// README mục "Cú pháp — Điều kiện tiên quyết": app v21 phải chủ động bật
// FetchBackend thì HttpResponse/HttpErrorResponse.responseType mới khác undefined
// (XHR vẫn là mặc định ở v21 — Fetch thành default ở v22, xem 9_angular-22).
// Demo folder gốc không kèm file config này — thêm vào app.config.ts của bạn:

// app.config.ts — ở v21, PHẢI chủ động withFetch() thì responseType mới khác undefined
provideHttpClient(withFetch())
