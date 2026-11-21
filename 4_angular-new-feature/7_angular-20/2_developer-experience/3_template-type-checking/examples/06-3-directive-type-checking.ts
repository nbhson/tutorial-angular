// directive.ts
@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  @Input() highlightColor = 'yellow';
}
