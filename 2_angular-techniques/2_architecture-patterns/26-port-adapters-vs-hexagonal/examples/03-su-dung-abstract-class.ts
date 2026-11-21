// Port (Abstract Class)
export abstract class FruitService {
  abstract getAllFruits(): Observable<Fruit[]>;
  abstract getFruitById(id: string): Observable<Fruit>;
}

// Adapter
@Injectable()
export class FruitServiceAdapter implements FruitService {
  // Triển khai tương tự như trên
}

// Sử dụng trong Component
@Component({
  providers: [
    {
      provide: FruitService,
      useClass: FruitServiceAdapter,
    },
  ],
})
export class App {
  fruitService = inject(FruitService);
}
