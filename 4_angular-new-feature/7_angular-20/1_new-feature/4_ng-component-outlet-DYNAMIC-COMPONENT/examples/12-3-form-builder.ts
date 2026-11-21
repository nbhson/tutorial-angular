@Component({
  imports: [NgComponentOutlet],
  template: `
    @for (field of formFields; track field.name) {
      <div class="form-field">
        <label>{{ field.label }}</label>
        <ng-container
          [ngComponentOutlet]="field.component"
          [ngComponentOutletInputs]="field.config"
          [ngComponentOutletOutputs]="field.handlers"
        />
      </div>
    }
  `
})
export class DynamicFormComponent {
  formFields = [
    {
      name: 'username',
      label: 'Username',
      component: TextInputComponent,
      config: { placeholder: 'Enter username', required: true }
    },
    {
      name: 'role',
      label: 'Role',
      component: SelectComponent,
      config: { options: ['Admin', 'User', 'Guest'] }
    }
  ];
}
