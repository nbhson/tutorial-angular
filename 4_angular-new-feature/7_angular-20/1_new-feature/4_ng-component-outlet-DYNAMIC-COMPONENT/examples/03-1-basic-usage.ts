import { Component } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { AdminPanelComponent } from './admin-panel.component';
import { UserPanelComponent } from './user-panel.component';

@Component({
  selector: 'app-dashboard',
  imports: [NgComponentOutlet],
  template: `
    <ng-container [ngComponentOutlet]="currentComponent" />
  `
})
export class DashboardComponent {
  currentComponent = AdminPanelComponent;

  switchToUser() {
    this.currentComponent = UserPanelComponent;
  }
}
