// Lưu ý: HasColor, CdkMenu phải là standalone: true mới dùng được trong hostDirectives
@Directive({ selector: '[hasColor]', standalone: true })
export class HasColor { }

@Component({
  selector: 'mat-menu',
  hostDirectives: [HasColor, {
    directive: CdkMenu,
    inputs: ['cdkMenuDisabled: disabled'],
    outputs: ['cdkMenuClosed: closed']
  }]
})
class MatMenu {}
