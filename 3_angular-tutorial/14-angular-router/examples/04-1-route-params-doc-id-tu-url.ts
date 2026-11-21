// user-detail.component.ts
import { Component, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-user-detail',
  template: `<h2>User {{ userId() }}</h2>`,
})
export class UserDetailComponent {
  // Cach 1 (v16+, khuyen nghi): withComponentInputBinding -> params thanh input signal
  userId = input.required<string>();

  // Cach 2: ActivatedRoute
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
}
