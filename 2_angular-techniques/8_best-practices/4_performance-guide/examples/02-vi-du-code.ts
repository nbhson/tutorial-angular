// OnPush là default v22 — không cần set tay cho component mới
@Component({ selector: 'app-fast', template: `{{ v() }}` })
export class Fast { v = signal(0); }
