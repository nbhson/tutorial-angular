// user-card.component.ts — standalone, tu khai bao dependencies
import { Component } from '@angular/core';
import { TruncatePipe } from './truncate.pipe';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [TruncatePipe], // pipe duoc khai bao truc tiep
  template: `<p [appHighlight]>{{ user.bio | truncate:80 }}</p>`,
})
export class UserCardComponent {}
