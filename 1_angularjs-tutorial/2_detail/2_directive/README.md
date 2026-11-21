# Directive

Mục này là danh mục tổng hợp các directive của AngularJS. Đọc để có bức tranh toàn cảnh "hộp dụng cụ" trước khi đi sâu vào từng directive ở các mục con.

AngularJS | Directives
AngularJS | `ng-list` Directive
AngularJS | `ng-disabled` Directive
AngularJS | `ng-mouseup` Directive
AngularJS | `ng-keyup` Directive
AngularJS | `ng-focus` Directive
AngularJS | `ng-keypress` Directive
AngularJS | `ng-hide` Directive
AngularJS | `ng-dblclick` Directive
AngularJS | `ng-mousedown` Directive
AngularJS | `ng-change` Directive
AngularJS | `ng-maxlength` Directive
AngularJS | `ng-blur` Directive
AngularJS | `ng-controller` Directive
AngularJS | `ng-mouseleave` Directive
AngularJS | `ng-bind` Directive
AngularJS | `ng-mouseenter` Directive
AngularJS | `ng-click` Directive
AngularJS | `ng-copy` Directive
AngularJS | `ng-mousemove` Directive
AngularJS | `ng-minlength` Directive
AngularJS | `ng-checked` Directive
AngularJS | `ng-if` Directive
AngularJS | `ng-cut` Directive
AngularJS | `ng-readonly` Directive
AngularJS | `textarea Directive`
AngularJS | `input Directive`
AngularJS | `ng-include` Directive
AngularJS | `ng-jq` Directive
AngularJS | `ng-model` Directive
AngularJS | `ng-transclude` Directive
AngularJS | `ng-class`-even Directive
AngularJS | `ng-class`-odd Directive
AngularJS | `ng-value` Directive
AngularJS | `ng-bind`-template Directive
AngularJS | `ng-form` Directive
AngularJS | `ng-bind`-html Directive
AngularJS | `ng-class` Directive
AngularJS | `ng-pluralize` Directive
AngularJS | `ng-pattern` Directive
AngularJS | `ng-style` Directive
AngularJS | `ng-switch` Directive
AngularJS | `ng-show` Directive
AngularJS | `ng-srcset` Directive
AngularJS | `ng-src` Directive
AngularJS | `ng-submit` Directive
AngularJS | `ng-app` Directive
AngularJS | `ng-href` Directive
AngularJS | `ng-required` Directive
AngularJS | `ng-init` Directive
AngularJS | `ng-paste` Directive
AngularJS | `ng-open` Directive
AngularJS | `ng-options` Directive
AngularJS | `ng-selected` Directive
AngularJS | `ng-non`-bindable Directive

Có 3 kiểu prefixes mà AngularJS cung cấp đó là

Mục này nói về 3 ký hiệu định nghĩa cách directive nhận dữ liệu từ bên ngoài. Đây là phần trọng tâm — đọc kỹ vì nó quyết định dữ liệu chảy một chiều hay hai chiều giữa component cha và con.

Giống như 3 loại "van" nối component cha với component con: van `@` chỉ cho nước chảy một chiều vào, van `=` nối ống đôi hai chiều, còn van `&` là cái còi để con bấm nhờ cha làm việc gì đó.

"@" ( Text binding / one-way binding )
"=" ( Direct model binding / two-way binding )
"&" ( Behaviour binding / Method binding )

> **Tóm gọn 1 câu:** AngularJS có 3 prefix khi khai báo directive: `@` cho binding một chiều, `=` cho binding hai chiều, và `&` để binding hành vi (gọi method của component cha).
