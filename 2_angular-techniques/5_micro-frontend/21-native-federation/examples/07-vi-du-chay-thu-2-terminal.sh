# Workspace
ng new mf-tutorial --no-create-application
cd mf-tutorial
ng generate application shell --routing
ng generate application mfe1 --routing

# Federation
npm i -D @angular-architects/native-federation
ng g @angular-architects/native-federation:init --project mfe1 --port 4201 --type remote
ng g @angular-architects/native-federation:init --project shell --port 4200 --type dynamic-host

# Terminal 1 — remote trước
ng serve mfe1 -o
# Terminal 2 — host sau
ng serve shell -o
