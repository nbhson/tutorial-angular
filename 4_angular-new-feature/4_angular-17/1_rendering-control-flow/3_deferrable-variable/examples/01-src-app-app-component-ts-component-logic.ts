import { Component } from '@angular/core';
import { LargeComponent } from './components/large/large.component';
import { Large2Component } from "./components/large-2/large-2.component";

@Component({
  selector: 'app-root',
  imports: [LargeComponent, Large2Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  load: boolean = false;   // Kiểm soát khi nào prefetch bundle
  show: boolean = false;   // Kiểm soát khi nào hiển thị component

  onLoad() {
    this.load = true;      // Trigger prefetch — bắt đầu tải bundle
  }

  onDisplay() {
    this.show = true;      // Trigger display — hiển thị component
  }
}
