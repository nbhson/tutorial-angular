// withFetch() + keepalive per-request (đúng):
provideHttpClient(withFetch());
this.http.post(url, body, { keepalive: true });

// ❌ INVENTED, không tồn tại:
// provideHttpClient(withFetch(), withKeepalive());
