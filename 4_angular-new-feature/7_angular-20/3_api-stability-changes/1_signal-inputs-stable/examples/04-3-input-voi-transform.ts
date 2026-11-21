@Component({
  selector: 'app-avatar',
  template: `<img [src]="avatarUrl()" [alt]="name()" />`
})
export class AvatarComponent {
  name = input.required<string>();

  // Transform input
  avatarUrl = computed(() =>
    `/api/avatar/${encodeURIComponent(this.name())}`
  );
}
