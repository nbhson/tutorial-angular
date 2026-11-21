provideRouter(routes,
  withComponentInputBinding({ queryParams: false }),
);
provideRouter(routes,
  withComponentInputBinding({ unmatchedInputBehavior: 'undefinedIfStale' }),
);
