syncWithServer(): Observable<any> {
  return this.http.post('/api/sync', this.localData);
  // Sync hoàn thành dù user navigate
}
