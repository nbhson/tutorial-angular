import {StatusChangeEvent} from '@angular/forms';
import {filter} from 'rxjs';

control.events.pipe(
  filter((e): e is StatusChangeEvent => e instanceof StatusChangeEvent),
).subscribe(event => {
  console.log('New status:', event.source.status);
});
