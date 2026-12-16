import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  // inject() thay thế constructor injection
  private auth = inject(AuthService);
  private logger = inject(LoggerService);

  ngOnInit() {
    this.logger.log('Component initialized');
    console.log(this.auth.currentUser);
  }
}
