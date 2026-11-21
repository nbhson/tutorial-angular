export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: 'features', component: FeaturesComponent },
      { path: 'pricing', component: PricingComponent },
      { path: 'faq', component: FaqComponent },
    ]
  },
  {
    path: 'docs',
    component: DocsComponent,
    data: { scrollOffset: [0, 100] }  // Custom offset per route
  }
];
