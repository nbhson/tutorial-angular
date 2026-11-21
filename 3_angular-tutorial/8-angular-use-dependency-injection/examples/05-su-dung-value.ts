import configData from './config.json';
@NgModule({
  providers: [
    { provide: 'config', useValue: configData }
  ],
})
