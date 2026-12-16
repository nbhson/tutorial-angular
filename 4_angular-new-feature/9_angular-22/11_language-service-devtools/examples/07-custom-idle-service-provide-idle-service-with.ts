// Tùy biến sâu hơn cho @defer on idle: class cài IdleService (requestOnIdle/cancelOnIdle) rồi đăng ký qua provideIdleServiceWith trong bootstrap — đổi cách scheduler chạy callback.
// (README mục "Cú pháp" — "Tùy biến sâu hơn: IdleService + provideIdleServiceWith", folder 11_language-service-devtools)

@Service()
class CustomIdleService implements IdleService {
  requestOnIdle(callback: (deadline?: IdleDeadline) => void, options?: IdleRequestOptions): number { … }
  cancelOnIdle(id: number) { … }
}

bootstrapApplication(App, { providers: [provideIdleServiceWith(CustomIdleService)] });
