// doc query params: /search?q=angular&page=2
searchComponent = {
  q: this.route.snapshot.queryParamMap.get('q'),
};

// navigate tu code
import { Router } from '@angular/router';
private router = inject(Router);

goSearch() {
  this.router.navigate(['/search'], { queryParams: { q: 'angular', page: 2 } });
}
