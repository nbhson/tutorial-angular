// v22: Fetch đã là default
provideHttpClient();

// Giữ hành vi cũ (cần upload progress):
import { provideHttpClient, withXhr } from '@angular/common/http';
provideHttpClient(withXhr());
