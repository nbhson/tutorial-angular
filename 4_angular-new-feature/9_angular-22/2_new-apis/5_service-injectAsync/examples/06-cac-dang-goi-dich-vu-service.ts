// Toàn bộ chữ ký API của decorator @Service (v22) — ghi nguyên dạng từ README; dòng thứ ba là chữ ký minh họa (dấu ? chỉ tính optional của key autoProvided), không phải cú pháp TypeScript gọi được.
// (README mục "Cú pháp" — "@Service() thay @Injectable({providedIn:'root'})", folder 5_service-injectAsync)

@Service()                                    // ≡ @Injectable({providedIn: 'root'})
@Service({ autoProvided: false })             // KHÔNG tự provide — bạn tự thêm vào providers
@Service({ autoProvided?: true, factory: () => T })  // customize cách tạo instance
