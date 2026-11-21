@Injectable()
export class WebSocketUserRepository implements UserRepository {
  constructor(private ws: WebSocket) {}

  findById(id: string): Observable<User> {
    return this.ws.send(`getUser:${id}`);
  }
  // ... các method khác
}
