// FormControl<TValue> - generic type parameter
const nameControl = new FormControl<string>('');
const ageControl = new FormControl<number>(0);

// Các method đều type-safe
nameControl.setValue('John');      // ✅
nameControl.setValue(123);         // ❌ Compile error
nameControl.value;                 // string | null
