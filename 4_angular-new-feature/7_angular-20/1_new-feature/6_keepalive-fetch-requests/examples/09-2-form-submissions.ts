submitForm(formData: any): Observable<any> {
  return this.http.post('/api/submit', formData);
  // Form data được gửi dù user navigate
}
