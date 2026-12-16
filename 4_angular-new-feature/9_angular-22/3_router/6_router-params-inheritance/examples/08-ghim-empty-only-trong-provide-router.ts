// Ghim lại hành vi kế thừa cũ ('emptyOnly') trên Angular 22 khi codebase từng dựa vào việc route con KHÔNG thấy param cha — đặt withRouterConfig ngay trong provideRouter.
// (README mục "Migration — giữ hành vi cũ nếu cần", folder 6_router-params-inheritance)

provideRouter(routes, withRouterConfig({ paramsInheritanceStrategy: 'emptyOnly' }));
