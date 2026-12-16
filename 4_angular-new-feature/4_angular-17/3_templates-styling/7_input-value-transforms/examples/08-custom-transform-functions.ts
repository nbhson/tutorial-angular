// Custom transform: uppercase string
function uppercaseTransform(value: string): string {
  return value?.toUpperCase() ?? '';
}

@Component({...})
export class MyComponent {
  @Input({ transform: uppercaseTransform }) name: string = '';
}
