import type {ActivatedRouteSnapshot, UrlTree} from '@angular/router';

type RedirectFunction = (
  route: Pick<
    ActivatedRouteSnapshot,
    'routeConfig' | 'url' | 'params' | 'queryParams' | 'fragment' | 'data' | 'outlet' | 'title'
  >,
) => MaybeAsync<string | UrlTree>;
