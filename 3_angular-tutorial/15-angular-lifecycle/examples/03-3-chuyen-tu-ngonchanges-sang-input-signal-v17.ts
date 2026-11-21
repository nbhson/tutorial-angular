// Cach cu — @Input + ngOnChanges
@Input() userId!: string;
ngOnChanges(changes: SimpleChanges) {
  if (changes['userId'] && !changes['userId'].firstChange) {
    this.loadUser(changes['userId'].currentValue);
  }
}

// Cach moi — input() + effect()
import { input, effect, inject } from '@angular/core';
import { UserApiService } from './user-api.service';

private api = inject(UserApiService);
userId = input.required<string>();

constructor() {
  // effect tu track input, chay lai khi userId doi
  effect(() => {
    const id = this.userId();
    this.loadUser(id);
  });
}
