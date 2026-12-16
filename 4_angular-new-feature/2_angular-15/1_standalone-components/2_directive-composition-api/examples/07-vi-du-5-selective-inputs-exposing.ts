@Component({
  selector: 'app-tooltip-wrapper',
  hostDirectives: [{
    directive: TooltipDirective,
    inputs: ['tooltipText: text'],  // Chỉ expose text input
    outputs: ['tooltipShown: shown']
  }],
  template: `<ng-content></ng-content>`
})
export class TooltipWrapperComponent { }
