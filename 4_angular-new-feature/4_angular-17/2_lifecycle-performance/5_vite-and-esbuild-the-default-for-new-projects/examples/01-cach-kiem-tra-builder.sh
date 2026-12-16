# Tạo project mới — mặc định dùng Vite + esBuild
ng new my-app

# Kiểm tra builder trong angular.json
cat angular.json | grep builder
# "builder": "@angular-devkit/build-angular:application"

# Cũ builder (webpack) sẽ hiển thị:
# "builder": "@angular-devkit/build-angular:browser"
