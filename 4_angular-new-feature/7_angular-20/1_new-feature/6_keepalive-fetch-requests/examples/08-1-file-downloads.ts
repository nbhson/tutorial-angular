downloadFile(fileId: string): Observable<Blob> {
  return this.http.get(`/api/files/${fileId}`, {
    responseType: 'blob'
  });
  // Download tiếp tục dù user navigate
}
