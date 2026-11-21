# 1. Cài angular-eslint
npm i -D @angular-eslint/eslint-plugin @angular-eslint/eslint-plugin-template \
    @angular-eslint/schematics eslint typescript-eslint

# 2. Chạy schematic (tự sinh eslint.config.js thông minh)
ng g @angular-eslint/schematics:convert-tslint-to-eslint
