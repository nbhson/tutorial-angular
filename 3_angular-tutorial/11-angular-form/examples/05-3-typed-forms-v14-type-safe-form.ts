// typed-form.component.ts
import { Component } from '@angular/core';
import { FormControl, FormRecord, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `<input [formControl]="emailCtrl" />`
})
export class TypedFormComponent {
  // Typed: TypeScript bat loi ngay luc compile
  emailCtrl = new FormControl<string>('', { nonNullable: true });
  // FormRecord: luc nao cung co the add/remove key
  extras = new FormRecord<FormControl<string>>({});

  // FormGroup voi interface
  profileForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true }),
    lastName: new FormControl('', { nonNullable: true }),
    age: new FormControl<number | null>(null),
  });
}
