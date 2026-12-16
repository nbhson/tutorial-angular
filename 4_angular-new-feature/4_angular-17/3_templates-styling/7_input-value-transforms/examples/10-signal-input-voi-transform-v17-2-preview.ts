import { booleanAttribute, Component, input } from '@angular/core';

@Component({ selector: 'my-expander', template: `...` })
export class Expander {
  readonly expanded = input(false, { transform: booleanAttribute });
}
