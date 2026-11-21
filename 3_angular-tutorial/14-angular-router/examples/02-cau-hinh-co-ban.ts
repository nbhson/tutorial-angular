// app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Trang chu' },
  { path: 'users', component: HomeComponent, title: 'Nguoi dung' },
  { path: 'users/:id', component: HomeComponent, title: 'Chi tiet' },
  { path: '**', component: NotFoundComponent, title: '404' }, // wildcard phai nam cuoi
];
