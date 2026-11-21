// v19 dùng key `request:` — từ v20 đổi tên thành `params:` (breaking rename)
resource<T, R>({
  request: () => R,           // v19 — Signal hoặc getter — input
  // params: () => R,        // v20+ — tên mới thay cho `request`
  loader: async (params) => { // Async function — fetch data
    params.request;           // v19 — giá trị từ request (v20: params.params)
    params.abortSignal;       // AbortController signal
    return data as T;
  }
}): ResourceRef<T>
