@Component({
  selector: 'app-demo',
  template: `
    <div
      // comment trên 1 dòng — hợp lệ từ v22
      /* comment block — hợp lệ từ v22 */
      attr1="value1"
      /*
         comment nhiều dòng
         giải thích binding dưới
      */
      [attr2]="value2"
    ></div>
  `
})
export class DemoComponent {}
