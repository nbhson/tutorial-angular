@Pipe({ name: 'vnCurrency' })
export class VnCurrencyPipe implements PipeTransform {
  transform(value: number | string): string {
    const n = Number(value); // convert — dung logic cua bai nay
    if (isNaN(n)) return '—';
    return new Intl.NumberFormat('vi-VN').format(n) + ' ₫';
  }
}
// template: {{ price | vnCurrency }}
