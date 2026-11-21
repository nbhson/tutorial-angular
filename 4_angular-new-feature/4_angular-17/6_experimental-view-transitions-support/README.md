# Experimental View Transitions Support

## Tổng quan

Angular 17 tích hợp **View Transitions API** của browser vào Angular Router thông qua `withViewTransitions()`. Tính năng này cho phép tạo animated transitions mượt mà giữa các routes khi navigating, sử dụng native browser capabilities. Ví von: giống như hiệu ứng chuyển cảnh trong phim — cảnh cũ mờ dần, cảnh mới trượt vào, tất cả do trình duyệt lo.

> Note version: trong v17 là experimental, từ v19/v20 là developer preview.

View Transitions API là một Web Platform API mới, cho phép developers tạo smooth transitions khi thay đổi DOM — bao gồm cả SPA navigation.

> **Tóm gọn 1 câu:** View Transitions cho phép chuyển trang mượt như chuyển cảnh phim, nhờ browser tự animate — vẫn experimental trong v17 nên dùng có cân nhắc.

## Cấu trúc files

```
6_experimental-view-transitions-support/
├── src/
│   ├── app/
│   │   ├── app.component.html        # Root template
│   │   ├── app.component.ts          # Root component
│   │   ├── app.component.scss        # Styles
│   │   ├── app.config.ts             # App config — withViewTransitions()
│   │   ├── app.routes.ts             # Routes — PhotoList, PhotoDetail
│   │   ├── components/
│   │   │   ├── photolist/
│   │   │   │   ├── photolist.component.html    # Photo list template
│   │   │   │   ├── photolist.component.ts      # Photo list logic
│   │   │   │   └── photolist.component.scss    # Styles
│   │   │   └── photodetail/
│   │   │       ├── photodetail.component.html  # Photo detail template
│   │   │       ├── photodetail.component.ts    # Photo detail logic
│   │   │       └── photodetail.component.scss  # Styles
│   │   └── constant/
│   │       └── photo.constant.ts     # Photo data constant
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/app.config.ts` — Router Configuration

Kích hoạt View Transitions API trong router:

> 📄 **Code ví dụ:** [`examples/01-src-app-app-config-ts-router-configuration.ts`](examples/01-src-app-app-config-ts-router-configuration.ts)

> Alternative cho NgModule: `RouterModule.forRoot(routes, { enableViewTransitions: true })`.

**Giải thích:**
- `withViewTransitions()` — kích hoạt View Transitions API cho Angular Router
- Khi navigating giữa routes, browser sẽ tự động tạo smooth transition animation

### `src/app/app.routes.ts` — Route Definitions

Hai routes demo: Photo List (trang chủ) và Photo Detail (chi tiết ảnh):

> 📄 **Code ví dụ:** [`examples/02-src-app-app-routes-ts-route-definitions.ts`](examples/02-src-app-app-routes-ts-route-definitions.ts)

### `src/app/components/photolist/photolist.component.ts` — Photo List

Component hiển thị danh sách ảnh thumbnail, mỗi ảnh có `viewTransitionName` để tạo transition effect:

> 📄 **Code ví dụ:** [`examples/03-src-app-components-photolist-photolist-component-ts-photo.ts`](examples/03-src-app-components-photolist-photolist-component-ts-photo.ts)

### `src/app/components/photolist/photolist.component.html` — Photo List Template

Sử dụng `viewTransitionName` CSS property để đánh dấu element cần transition:

> 📄 **Code ví dụ:** [`examples/04-src-app-components-photolist-photolist-component-html-photo.html`](examples/04-src-app-components-photolist-photolist-component-html-photo.html)

**Giải thích:**
- `[style.viewTransitionName]` — Gán unique name cho mỗi image để browser biết cần transition element nào
- Khi navigate sang detail page, image sẽ animate mượt mà từ thumbnail sang full-size

### `src/app/components/photodetail/photodetail.component.ts` — Photo Detail

Component hiển thị chi tiết ảnh, sử dụng cùng `viewTransitionName` để tạo transition:

> 📄 **Code ví dụ:** [`examples/05-src-app-components-photodetail-photodetail-component-ts-photo.ts`](examples/05-src-app-components-photodetail-photodetail-component-ts-photo.ts)

### `src/app/components/photodetail/photodetail.component.html` — Photo Detail Template

> 📄 **Code ví dụ:** [`examples/06-src-app-components-photodetail-photodetail-component-html-photo.html`](examples/06-src-app-components-photodetail-photodetail-component-html-photo.html)

**Key point:** Cùng `viewTransitionName` value (`photo-id-100`) xuất hiện ở cả list và detail — browser tự động animate giữa hai element này.

### `src/app/constant/photo.constant.ts` — Photo Data

> 📄 **Code ví dụ:** [`examples/07-src-app-constant-photo-constant-ts-photo-data.ts`](examples/07-src-app-constant-photo-constant-ts-photo-data.ts)

## Cách View Transitions hoạt động

Mục này nói về trình tự diễn ra khi bạn click link giữa hai trang — đọc để hiểu browser "nhìn" gì mà biết phải animate cái nào.

```
1. User click link trong Photo List
2. Angular navigates sang Photo Detail route
3. Browser detect viewTransitionName conflict
4. Browser tự động animate:
   - Thumbnail image (300x200) → Full-size image (600x400)
   - Smooth scaling + positioning transition
5. Transition hoàn tất
```

Ví von: `viewTransitionName` giống như thẻ tên đeo trên người — hai diễn viên ở hai cảnh khác nhau cùng đeo một thẻ tên, browser sẽ quay cận cảnh chuyển động của họ giữa hai cảnh.

> **Tóm gọn 1 câu:** Browser match hai element trùng `viewTransitionName` ở hai route và tự animate giữa chúng.

## Custom View Transitions

Mục này nói về cách tự định nghĩa animation thay vì dùng mặc định của browser.

> 📄 **Code ví dụ:** [`examples/08-custom-view-transitions.ts`](examples/08-custom-view-transitions.ts)

## CSS Custom Transitions

Mục này nói về cách tinh chỉnh animation bằng CSS thuần.

> 📄 **Code ví dụ:** [`examples/09-css-custom-transitions.css`](examples/09-css-custom-transitions.css)

## Lưu ý quan trọng

Mục này gom các giới hạn cần biết trước khi áp dụng.

1. **Experimental trong v17** — API có thể thay đổi (developer preview từ v19/v20)
2. **Browser support** — Chromium-based là chính, các browser khác progressive enhancement (không có transition nhưng vẫn navigate bình thường)
3. **`viewTransitionName` phải unique** — Mỗi element cần unique name để transition đúng
4. **Fallback behavior** — Browser không hỗ trợ sẽ ignore transitions, vẫn hoạt động bình thường
5. **Có `skipTransition()`** cho fragment navigation / reduced-motion

> **Tóm gọn 1 câu:** Tính năng vẫn experimental, cần Chromium để thấy hiệu ứng, và mỗi element phải có `viewTransitionName` riêng — không support thì app vẫn chạy bình thường.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/10-cach-su-dung.sh`](examples/10-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular View Transitions](https://angular.dev/guide/animations/view-transitions)
- [Introducing Angular v17](https://blog.angular.dev/introducing-angular-v17-4d7033312e4b)
- [View Transitions API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)