// Mới: tách progress
this.http.post('/upload', fd, { reportUploadProgress: true });
this.http.get('/file', { reportDownloadProgress: true });
