import {ValueChangeEvent} from '@angular/forms';
import {filter} from 'rxjs';

private fromChange() {
  const firstNameValue$ = this.f['firstName'].events.pipe(
    filter((e): e is ValueChangeEvent<string | null> => e instanceof ValueChangeEvent),
  ).subscribe((event) => {
    console.log('Value changed to:', event.value);
  });

  const firstNameStatus$ = this.f['firstName'].events.pipe(
    filter((e): e is StatusChangeEvent => e instanceof StatusChangeEvent),
  ).subscribe((event) => {
    const value = event.source.value as string;
    const status = event.source.status;

    console.log('Control status changed to:', status);

    if (status === 'INVALID' && value.includes('1')) {
      // Step 1 — Override validators
      this.f['firstName'].setValidators([
        Validators.required,
        Validators.minLength(1)
      ]);

      // Step 2 — Update the validation state of the control
      this.f['firstName'].updateValueAndValidity();
    }
  });

  this._subscription.add(firstNameValue$);
  this._subscription.add(firstNameStatus$);
}
