// Subscribe vào unified events stream — official API là class hierarchy, lọc bằng instanceof
import { ValueChangeEvent, StatusChangeEvent } from '@angular/forms';
import { filter } from 'rxjs';

control.events.pipe(
  filter((e): e is ValueChangeEvent<typeof control.value> => e instanceof ValueChangeEvent),
).subscribe(event => {
  console.log('Value:', event.value); // giá trị mới lấy trực tiếp từ event
  console.log('Source:', event.source); // reference tới control gốc
});
