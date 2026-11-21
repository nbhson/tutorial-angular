// v22: không cần withFetch() nữa — Fetch đã là default
provideHttpClient();

// Muốn giữ hành vi cũ (upload progress):
provideHttpClient(withXhr());
