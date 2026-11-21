// Service
@Injectable()
export class MyService {
  constructor(@Inject('config') private config: any) {
    console.log(config);
  }
}

// Module
@NgModule({
  providers: [{ provide: 'config', useValue: { setting1: 'value1', setting2: 'value2' } }],
})
export class MyModule {}
