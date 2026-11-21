// Sai: gia tri mac dinh la null
const ctrl = new FormControl(null); // typeof null

// Dung: dung nonNullable hoac gia tri mac dinh la string rong
const ctrl1 = new FormControl('', { nonNullable: true });
const ctrl2 = new FormControl<string | null>(null);
// Lay gia tri: ctrl.value ?? 'default'
