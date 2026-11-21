// user.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { expect, it, describe, beforeEach, afterEach } from 'vitest';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),        // HttpClient that
        provideHttpClientTesting(), // Mock backend
      ],
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  // Sau moi test, kiem tra khong con request nao bi bo sot
  afterEach(() => httpMock.verify());

  it('goi GET /users va tra ve danh sach', () => {
    const mockUsers = [
      { id: 1, name: 'An', email: 'an@example.com' },
      { id: 2, name: 'Binh', email: 'binh@example.com' },
    ];

    service.getUsers().subscribe(users => {
      expect(users.length).toBe(2);
      expect(users[0].name).toBe('An');
    });

    // "chot" request dang cho
    const req = httpMock.expectOne('https://api.example.com/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers); // gia lap response
  });

  it('xu ly loi 404', () => {
    let errorResponse: any;
    service.getUsers().subscribe({ error: (err: any) => errorResponse = err });

    const req = httpMock.expectOne('https://api.example.com/users');
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    expect(errorResponse.status).toBe(404);
  });
});
