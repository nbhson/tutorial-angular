processPayment(paymentData: PaymentData): Observable<PaymentResult> {
  return this.http.post('/api/payments', paymentData);
  // Payment xử lý xong dù user navigate
}
