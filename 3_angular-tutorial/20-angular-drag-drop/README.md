# Angular Drag and Drop (CDK)

> Nguồn: https://angular.dev/guide/drag-drop + https://material.angular.dev/cdk/drag-drop

## Tổng quan
CDK `DragDropModule` cho kéo-thả, sắp xếp list, chuyển giữa lists mà không cần lib ngoài. Kết hợp tốt với `@for` + signals. Ví von: CDK DragDrop giống như bộ "ray trượt" lắp sẵn — bạn chỉ cần đánh dấu đâu là vùng thả (`cdkDropList`), đâu là vật trượt (`cdkDrag`), phần còn lại (hồng ngoại cảm ứng vị trí, sắp xếp lại) nó tự lo.

> **Tóm gọn 1 câu:** CDK DragDrop cho kéo-thả và sắp xếp list không cần thư viện ngoài — đánh dấu list + item, bắt sự kiện `dropped`, và dùng `moveItemInArray`/`transferArrayItem` cập nhật dữ liệu.

## Điểm chính
- `cdkDropList` + `cdkDrag`; sự kiện `(cdkDropListDropped)` trả `CdkDragDrop<T>`.
- Sắp xếp trong list: `moveItemInArray`; chuyển list: `transferArrayItem`.
- Thuộc tính hỗ trợ: `cdkDragBoundary`, `cdkDragLockAxis="x|y"`, `cdkDropListOrientation="horizontal"`.

> **Tóm gọn 1 câu:** Ba bước cơ bản: gắn `cdkDropList`/`cdkDrag`, xử lý `(cdkDropListDropped)`, và cập nhật mảng bằng `moveItemInArray` hoặc `transferArrayItem`.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.sh`](examples/02-vi-du-code.sh)

## Tham khảo
- [Drag and drop](https://angular.dev/guide/drag-drop)
- [CDK DragDrop](https://material.angular.dev/cdk/drag-drop/overview)
