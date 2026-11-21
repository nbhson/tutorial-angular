// confirm-dialog.component.ts
import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Xac nhan xoa?</h2>
    <mat-dialog-content>Thao tac nay khong the hoan tac.</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton mat-dialog-close>Huy</button>
      <button matButton="filled" [mat-dialog-close]="true">Xoa</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmDialogComponent {}

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatSnackBarModule],
  template: `<button matButton="filled" (click)="deleteItem()">Xoa item</button>`,
})
export class DeleteDemoComponent {
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  deleteItem() {
    this.dialog.open(ConfirmDialogComponent).afterClosed().subscribe(confirmed => {
      if (confirmed) {
        // call API xoa...
        this.snackBar.open('Da xoa thanh cong', 'Hoan tac', {
          duration: 5000,
        });
      }
    });
  }
}
