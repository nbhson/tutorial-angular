# Automatic Import in Language Service (Angular 15)

> Phạm vi v15 (official blog): tự động import **components** dùng trong template nhưng chưa thêm vào
> `standalone component` hoặc `NgModule`. Directive/pipe auto-import hoàn thiện ở bản sau.
> Cần VS Code Angular Language Service + standalone/NgModule context.

Ví von cho dễ hình dung: tính năng này như một trợ lý đứng cạnh bàn làm việc — bạn vừa nhắc tên món đồ trong template, trợ lý lập tức tự đi lấy và đưa đúng "hóa đơn nhập hàng" (câu import) vào code, bạn khỏi đứng dậy đi lấy.

## Tổng quan

Mục này nêu bối cảnh: trước đây phải làm gì, giờ Angular lo gì. Lưu ý phạm vi v15 chỉ là components.

Trước Angular 15, khi thêm component mới vào template, bạn phải tự import manually. Giờ đây, Language Service tự động detect và suggest imports (v15: cho components).

> **Tóm gọn 1 câu:** Từ v15, dùng component trong template mà quên import thì Language Service tự phát hiện và đề xuất thêm — nhưng phạm vi v15 chỉ là components, directive/pipe tới bản sau.

## Ví dụ

Mục này cho thấy trải nghiệm thực tế trong editor: viết trước, để IDE đề xuất import sau.

> 📄 **Code ví dụ:** [`examples/01-vi-du.ts`](examples/01-vi-du.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du.ts`](examples/02-vi-du.ts)

## Features

Mục này đi qua 3 kiểu auto-import theo phạm vi của v15 và sau đó.

### 1. Component Auto-import

Mục này là tính năng chính của v15: component dùng trong template được tự thêm vào imports.

> 📄 **Code ví dụ:** [`examples/03-1-component-auto-import.html`](examples/03-1-component-auto-import.html)

### 2. Directive Auto-import (mở rộng sau v15)

Mục này nói về phần "mở rộng sau": directive auto-import chưa hoàn thiện ở v15.

> 📄 **Code ví dụ:** [`examples/04-2-directive-auto-import-mo-rong-sau-v15.html`](examples/04-2-directive-auto-import-mo-rong-sau-v15.html)

### 3. Pipe Auto-import (mở rộng sau v15)

Mục này tương tự cho pipe: cũng nằm trong nhóm hoàn thiện ở bản sau.

> 📄 **Code ví dụ:** [`examples/05-3-pipe-auto-import-mo-rong-sau-v15.html`](examples/05-3-pipe-auto-import-mo-rong-sau-v15.html)

## IDE Support

Khối dưới đây tóm tắt 4 bước trải nghiệm trong VS Code — từ lúc viết template tới lúc import được thêm tự động.

```
VS Code với Angular Language Service:
  1. Viết template code
  2. Language Service detect missing import
  3. Hiển thị lightbulb suggestion
  4. Click → Auto-import added
```

## Best Practices

Mục này là "quy tắc sử dụng trợ lý" để auto-import hoạt động trơn tru mà không sinh import thừa.

1. **Enable Angular Language Service** – Trong VS Code
2. **Accept suggestions** – Để auto-import hoạt động
3. **Review imports** – Kiểm tra sau khi auto-import

> **Tóm gọn 1 câu:** Auto-import như "trợ lý nhập hàng": bạn nhắc tên component trong template, IDE tự đề xuất thêm import — nhớ bật Angular Language Service và rà soát lại sau khi nhận.

---

**Summary**: Automatic Import trong Angular Language Service giúp tiết kiệm thời gian khi viết template. Components, directives, và pipes được auto-import khi sử dụng trong template.