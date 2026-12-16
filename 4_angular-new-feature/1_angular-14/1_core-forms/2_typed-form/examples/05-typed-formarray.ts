// FormArray yêu cầu type đồng nhất
lineItems = new FormArray([
  new FormControl('')
]);

lineItems.push(new FormControl(''));     // ✅ SUCCESS
lineItems.push(new FormControl(0));      // ❌ ERROR - wrong type

// FormArray trống - chỉ định generic type
lineItems = new FormArray<AbstractControl<string>>([]);
