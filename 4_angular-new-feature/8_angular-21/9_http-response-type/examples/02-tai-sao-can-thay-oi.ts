// Sau Angular 21 — có responseType để phân biệt
this._http.get<User[]>('/api/users', { observe: 'response' })
  .subscribe({
    error: (err: HttpErrorResponse) => {
      console.log(err.status);       // 0
      console.log(err.responseType); // 'opaque' | 'cors' | 'basic' | 'error' — biết ngay do CORS
    }
  });
