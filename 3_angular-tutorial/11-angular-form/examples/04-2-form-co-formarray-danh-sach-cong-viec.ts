// todo-form.component.ts
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="todoForm" (ngSubmit)="onSubmit()">
      <div formArrayName="todos">
        @for (todo of todos.controls; track $index; let i = $index) {
          <div [formGroupName]="i">
            <input formControlName="title" placeholder="Ten cong viec" />
            <button type="button" (click)="removeTodo(i)">Xoa</button>
            @if (todo.get('title')?.touched && todo.get('title')?.invalid) {
              <span class="error">Bat buoc nhap ten</span>
            }
          </div>
        }
      </div>
      <button type="button" (click)="addTodo()">Them cong viec</button>
      <button type="submit" [disabled]="todoForm.invalid">Luu tat ca</button>
    </form>
  `
})
export class TodoFormComponent {
  todoForm = new FormGroup({
    todos: new FormArray([
      new FormGroup({
        title: new FormControl('', Validators.required),
        done: new FormControl(false),
      })
    ])
  });

  get todos(): FormArray {
    return this.todoForm.get('todos') as FormArray;
  }

  addTodo() {
    this.todos.push(
      new FormGroup({
        title: new FormControl('', Validators.required),
        done: new FormControl(false),
      })
    );
  }

  removeTodo(index: number) {
    this.todos.removeAt(index);
  }

  onSubmit() {
    console.log(this.todoForm.getRawValue());
  }
}
