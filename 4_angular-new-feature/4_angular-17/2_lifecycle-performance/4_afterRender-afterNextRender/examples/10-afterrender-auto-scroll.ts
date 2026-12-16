// afterRender — Auto-scroll danh sách (ví dụ thực tế)
// Mỗi lần messages thay đổi → Angular render → sau đó scroll xuống

import { Component, ElementRef, ViewChild, afterRender } from '@angular/core';

@Component({
  selector: 'app-chat',
  template: `
    <div #chatWindow class="chat">
      <div *ngFor="let msg of messages">{{ msg }}</div>
    </div>
  `
})
export class ChatComponent {
  @ViewChild('chatWindow') chatWindow!: ElementRef;
  messages: string[] = [];

  ngAfterViewInit() {
    afterRender(() => {
      // Mỗi lần messages thay đổi → Angular render → sau đó scroll xuống
      const el = this.chatWindow.nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  addMessage(text: string) {
    this.messages.push(text); // → trigger render → afterRender chạy → auto-scroll
  }
}
