# 1. Cài adapter (devDependency)
npm i -D @angular-architects/native-federation

# 2. Biến app thành host hoặc remote
ng g @angular-architects/native-federation:init --project shell --port 4200 --type dynamic-host
ng g @angular-architects/native-federation:init --project mfe1 --port 4201 --type remote
