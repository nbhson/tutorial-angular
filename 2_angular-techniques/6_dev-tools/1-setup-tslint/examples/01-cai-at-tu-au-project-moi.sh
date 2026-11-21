# Tạo project mới đã có sẵn eslint (Angular v15+)
ng new my-app

# Thêm vào project cũ
ng add @angular-eslint/schematics
# schematic này:
# - cài @angular-eslint/*, typescript-eslint
# - tạo eslint.config.js (flat config)
# - xóa tslint.json nếu có
# - thêm "ng lint" vào angular.json
