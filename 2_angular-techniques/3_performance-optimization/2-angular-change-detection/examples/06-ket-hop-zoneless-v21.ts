// main.ts / app.config.ts — zoneless (mặc định từ v21, v22 giữ nguyên)
import { provideZonelessChangeDetection } from '@angular/core';

providers: [provideZonelessChangeDetection()];
