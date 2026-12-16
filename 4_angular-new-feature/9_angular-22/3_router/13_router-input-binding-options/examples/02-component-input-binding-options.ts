// Chữ ký đầy đủ của ComponentInputBindingOptions theo API docs — hai option mới cho withComponentInputBinding từ v22.0: queryParams (mặc định true) và unmatchedInputBehavior ('alwaysUndefined' mặc định | 'undefinedIfStale').
// (README mục "Cú pháp" — "Ký hiệu đầy đủ", folder 13_router-input-binding-options)

interface ComponentInputBindingOptions {
  queryParams?: boolean;                              // default: true
  unmatchedInputBehavior?:
    | 'alwaysUndefined'   // default — đảm bảo không stale data
    | 'undefinedIfStale'; // chỉ undef khi input từng có trong router data
}
