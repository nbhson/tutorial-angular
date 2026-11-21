import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-box',
  animations: [
    trigger('openClose', [
      state('open', style({ height: '200px', opacity: 1 })),
      state('closed', style({ height: '100px', opacity: 0.5 })),
      transition('open <=> closed', animate('300ms ease-in-out')),
    ]),
  ],
  template: `<div [@openClose]="isOpen() ? 'open' : 'closed'">...</div>`,
})
export class Box {
  isOpen = signal(true);
}
