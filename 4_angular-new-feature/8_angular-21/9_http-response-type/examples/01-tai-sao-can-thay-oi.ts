// Trước Angular 21 — CORS fail chỉ thấy status 0, không rõ nguyên nhân
this._http.get<User[]>('/api/users', { observe: 'response' })
  .subscribe({
    error: (err: HttpErrorResponse) => {
      console.log(err.status);  // 0 — opaque? network down? CORS?
      // Không phân biệt được
    }
  });
