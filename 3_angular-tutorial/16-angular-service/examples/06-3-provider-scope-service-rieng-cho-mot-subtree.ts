// Moi component provider tao instance rieng (khong phai root singleton)
@Component({
  selector: 'app-checkout',
  standalone: true,
  providers: [CheckoutDraftService], // instance moi cho moi <app-checkout>
  template: `...`,
})
export class CheckoutComponent {
  private draft = inject(CheckoutDraftService);
}
