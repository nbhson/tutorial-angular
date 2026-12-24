#!/usr/bin/env bash
# Chạy thử model() — folder này CHỈ có examples/ (snippet), không có package.json.
# Cách nhanh nhất: tạo project Angular 20 rồi chép demo 14/15 vào.

# 0) ĐỨNG Ở ĐÂY trước khi chạy: 4_angular-new-feature/7_angular-20/3_api-stability-changes/
#    (để đường dẫn ../2_model-inputs-stable/... bên dưới đúng)
cd 4_angular-new-feature/7_angular-20/3_api-stability-changes

# 1) Tạo project
npm install -g @angular/cli@20
ng new demo-model --defaults --style=css --skip-git
cd demo-model

# 2) Chép demo: child SliderComponent + parent BindingVariantsDemo trong cùng 1 file
#    examples/14-6-ba-cach-bind.ts  →  src/app/binding-variants.ts
cp ../2_model-inputs-stable/examples/14-6-ba-cach-bind.ts src/app/binding-variants.ts
#    template của parent:
cp ../2_model-inputs-stable/examples/15-6-ba-cach-bind.html src/app/binding-variants.html
#    (sửa templateUrl trong binding-variants.ts thành './binding-variants.html')

# 3) Gắn demo vào app.component.html:  <app-demo />

# 4) Chạy
ng serve
# Mở http://localhost:4200
#   - Kéo slider DÒNG 1: cả child lẫn parent nhích  → [(value)]
#   - Kéo slider DÒNG 2: chỉ child nhích, parent đứng yên  → [value]
#   - Kéo slider DÒNG 3: parent nhích vì mình tự nối (valueChange)
#   - Bấm "Parent đẩy 80": cả 4 child đều về 80 (data vẫn chảy xuống),
#     trong đó DÒNG 2 vừa mất giá trị 60 con vừa đổi → chính là bug mất đồng bộ.

# Muốn thử các snippet khác (alias, form, mutation):
#   13-5-input-khong-the-set.ts   →  bỏ class BrokenComponent vào project, xem lỗi TS
#   16-7-bay-mutation-object.ts   →  Bad vs Good, bật console.log trong effect() của parent
