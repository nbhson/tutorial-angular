const user = signal({ name: '', email: '' });
const userForm = form(user);

// Template
// <input [field]="userForm.name" type="text" />
