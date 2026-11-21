import {ValueChangeEvent} from '@angular/forms';
import {filter} from 'rxjs';

// Subscribe vào events stream — lọc đúng class event
control.events.pipe(
  filter((e): e is ValueChangeEvent<typeof control.value> => e instanceof ValueChangeEvent),
).subscribe(event => {
  console.log('Value:', event.value);   // giá trị mới, lấy trực tiếp từ event
  console.log('Source:', event.source); // reference tới control gốc
});
