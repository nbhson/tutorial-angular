import {ValueChangeEvent} from '@angular/forms';
import {filter} from 'rxjs';

control.events.pipe(
  filter((e): e is ValueChangeEvent<typeof control.value> => e instanceof ValueChangeEvent),
).subscribe(event => {
  console.log('New value:', event.value); // giá trị mới lấy trực tiếp từ event
  console.log('Source value:', event.source.value);
});
