# Tạo app/component zoneless (schematic --zoneless mới v20):
ng new my-app --zoneless
ng generate component my-component

# HMR template đã default trong v20 (không cần flag riêng)

# Migrate project lên v20:
ng update @angular/core @angular/cli

# Dry run:
ng update @angular/core --dry-run
