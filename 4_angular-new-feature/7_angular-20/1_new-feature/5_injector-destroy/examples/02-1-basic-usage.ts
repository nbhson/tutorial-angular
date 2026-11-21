import { Injector, inject } from '@angular/core';

// Tạo injector
const injector = Injector.create({
  providers: [
    { provide: LoggerService, deps: [] },
    { provide: DataService, deps: [LoggerService] },
  ]
});

// Sử dụng services
const logger = injector.get(LoggerService);
const dataService = injector.get(DataService);

logger.log('Hello!');

// Khi không cần nữa - cleanup tất cả
injector.destroy();
// LoggerService.ngOnDestroy() được gọi tự động
// DataService.ngOnDestroy() được gọi tự động
