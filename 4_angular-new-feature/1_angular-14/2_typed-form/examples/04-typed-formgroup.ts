interface SignUpForm {
  name: string;
  email: string;
  subscribe?: string;
}

const signUpFormGroup = new FormGroup<SignUpForm>({
  name: new FormControl(''),
  email: new FormControl('')
});

// Type-safe value access
const form = signUpFormGroup.value;
console.log(form.email);  // string | null | undefined
console.log(form.name);   // string | null | undefined

// Typed setValue
signUpFormGroup.setValue({
  name: 'John',
  email: 'john@example.com',
  subscribe: 'yes'  // optional field
});
