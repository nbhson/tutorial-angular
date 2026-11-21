// Base directives
@Directive({ selector: '[appTooltip]', standalone: true })
export class TooltipDirective { }

@Directive({ selector: '[appMenu]', standalone: true })
export class MenuDirective { }

// Compose
@Directive({
  selector: '[appMenuWithTooltip]',
  hostDirectives: [TooltipDirective, MenuDirective],
  standalone: true
})
export class MenuWithTooltipDirective { }

// Re-compose
@Directive({
  selector: '[appSpecialMenu]',
  hostDirectives: [MenuWithTooltipDirective],
  standalone: true
})
export class SpecialMenuDirective { }
