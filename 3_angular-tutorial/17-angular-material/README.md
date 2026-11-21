# Day 16: Angular Material — UI component library

## Muc tieu

- Cai dat va cau hinh Angular Material cho app.
- Dung cac component pho bien: Button, Input, Card, Table, Dialog, Snackbar.
- Hieu theming (M3 theme tokens, tu v17+).
- Ket hop Angular CDK (drag-drop, overlay, virtual scroll).
- So sanh voi React UI libraries (MUI, shadcn/ui).

## Khoi niem coi loi

Mục này nói về bộ "nội thất chuẩn" của Angular: thư viện Material và nền tảng CDK. Đọc để biết cài đặt thế nào và vì sao nên bắt đầu từ đây thay vì sưu tầm component lẻ.

### Angular Material la gi?

Angular Material la thu vien UI chinh thuc cua team Angular, lam theo Material Design. Diem manh: component chat luong cao, accessibility tu dong, co Angular CDK (Component Dev Kit) lam nen tang. Ví von: nếu app là một căn nhà, Angular Material là bộ "nội thất chuẩn hãng" — đồng bộ phong cách, lắp là dùng ngay, còn CDK là bộ "phụ kiện cơ khí" (kéo-thả, overlay, cuộn ảo) dùng để tự đóng đồ riêng.

> 📄 **Code ví dụ:** [`examples/01-angular-material-la-gi.sh`](examples/01-angular-material-la-gi.sh)

CLI hoi ban chon theme (azure/blue, magenta/violet, custom) va tu dong:
1. Them dependency `@angular/material`.
2. Them typography + theme style vao `styles.scss`.
3. Them font Roboto + Material Icons vao `index.html`.

Tu v17, Material dung **Material 3 tokens** — tuy chinh bang SCSS variables:

> 📄 **Code ví dụ:** [`examples/02-angular-material-la-gi.scss`](examples/02-angular-material-la-gi.scss)

> **Tóm gọn 1 câu:** `ng add @angular/material` lo từ A-Z (dependency, theme, font), còn theme từ v17 là Material 3 tokens chỉnh được bằng SCSS.

## Vi du chi tiet

Mục này gồm 4 ví dụ đi từ phổ biến đến nâng cao: Button/Input/Card, Table có sort + pagination, Dialog + Snackbar, và CDK Drag and Drop.

### 1. Button + Input + Card

> 📄 **Code ví dụ:** [`examples/03-1-button-input-card.ts`](examples/03-1-button-input-card.ts)

### 2. Table co sort + pagination (data tu JSONPlaceholder)

> 📄 **Code ví dụ:** [`examples/04-2-table-co-sort-pagination-data-tu-jsonplaceholder.ts`](examples/04-2-table-co-sort-pagination-data-tu-jsonplaceholder.ts)

### 3. Dialog + Snackbar

> 📄 **Code ví dụ:** [`examples/05-3-dialog-snackbar.ts`](examples/05-3-dialog-snackbar.ts)

### 4. CDK Drag and Drop

> 📄 **Code ví dụ:** [`examples/06-4-cdk-drag-and-drop.ts`](examples/06-4-cdk-drag-and-drop.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| UI library chinh | Angular Material | MUI / shadcn/ui / Ant Design |
| Theming | M3 tokens (SCSS) | `ThemeProvider` / CSS variables |
| Form field | `mat-form-field` + `matInput` | TextField (MUI) |
| Table | `mat-table` + MatSort/MatPaginator | TanStack Table + MUI |
| Dialog | `MatDialog` service | `<Dialog>` component / state |
| Toast | `MatSnackBar` service | `react-hot-toast` / sonner |
| Drag & drop | CDK DragDrop | dnd-kit |
| Virtual scroll | CDK VirtualScroll | TanStack Virtual / react-window |

> **Cách đọc bảng này:** mỗi dòng là một loại UI cần làm (form, table, dialog, toast...); so ngang để thấy Material cung ứng tương đương thư viện nào của React.

> 📄 **Code ví dụ:** [`examples/07-so-sanh-angular-vs-react.tsx`](examples/07-so-sanh-angular-vs-react.tsx)

Khac biet quan trong: Material xu dung **service** (MatDialog.open, MatSnackBar.open) dieu khien overlay tu imperative code; React libraries xu dung **state/component** (`open` boolean + JSX). Ca hai deu ho tro signal/observable de lang nghe ket qua.

> **Tóm gọn 1 câu:** Với overlay (dialog/toast), Angular Material điều khiển bằng service như "gọi tổng đài", React điều khiển bằng state như "tự bật công tắc" — chọn cách nào cũng được nhưng đừng lẫn lộn.

## Loi thuong gap

### 1. mat-error khong hien thi

`mat-error` chi hien thi khi control **touched va invalid**. Neu form vua load da invalid, loi se an cho den khi user touch. Neu muon hien ngay, tu kiem tra `hasError()` trong `mat-hint` hoac tu dieu kien `@if`.

### 2. Quen import module trong standalone component

Moi Material component la mot module (`MatButtonModule`, `MatInputModule`...). Quen import trong `imports: []` se bao loi "not a known element". Nho: Moi thu vien Material co module rieng, import dung thu can.

### 3. Theme khong ap dung / mau xau

Nguyen nhan: styles.scss chua include theme, hoac `ng add` bo qua buoc. Kiem tra `styles.scss` co `@include mat.theme(...)` (v17+) hoac prebuilt theme (v16-).

### 4. Dialog chua dong khi click backdrop

Mac dinh `MatDialog` dong khi click backdrop. Neu khong, co the da cau hinh `disableClose: true`. Khi dong tu dong, gia tri tra ve la `undefined` — kiem tra `afterClosed()` result truoc khi xu ly.

### 5. MatTable + data async

`[dataSource]` nhan array hoac DataSource object. Khi data la async (fetch tu API), can re-set `dataSource` hoac dung `MatTableDataSource` de co sort/pagination filter tu dong.

> **Tóm gọn 1 câu:** Các lỗi Material thường gặp đều có thể đoán trước được: `mat-error` chờ user touch, thiếu import module, thiếu theme, và dataSource chưa cập nhật khi data async.

## Best practices

1. **Dung `ng add @angular/material`** thay vi `npm install` thu cong — CLI cau hinh theme, font, animation dung ngay tu dau.
2. **Import dung module can** trong standalone component — khong import toan bo Material.
3. **Dung mat-form-field + mat-error** de validation message tu dong hien thi dung thoi diem.
4. **Snackbar + dialog**: dung service-based API cho thao tac "imperative", danh cho notification va confirm.
5. **CDK co nhieu thu vien nho**: drag-drop, overlay, virtual-scroll, a11y — khong can Material design cung dung duoc.

> **Tóm gọn 1 câu:** Cài bằng `ng add`, import đúng module cần dùng, và nhớ CDK vẫn dùng được cả khi bạn không theo Material Design.

## Bai tap

1. **Bai 1**: Xay dung form dang ky voi Material Input + Button. Co validation message dung `mat-error`.

2. **Bai 2**: Xay dung danh sach users voi `mat-table` + sort + pagination (data tu JSONPlaceholder).

3. **Bai 3**: Them nut xoa tren moi row. Click mo ConfirmDialog; confirm thi goi API DELETE (mock) va hien Snackbar.

4. **Bai 4**: Xay dung kanban board 2 cot voi CDK DragDrop, cho phep keo card giua 2 cot va sort trong 1 cot.

## Reference

- [Angular Material](https://material.angular.dev)
- [Getting started](https://material.angular.dev/guide/getting-started)
- [Theming (M3)](https://material.angular.dev/guide/theming)
- [Material Components catalog](https://material.angular.dev/components)
- [Angular CDK](https://material.angular.dev/cdk)
