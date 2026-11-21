// async/await
test('tải user', async () => {
  const user = await userService.find(1);
  expect(user.name).toBe('An');
});

// resolves / rejects
await expect(fetchData()).resolves.toBe('ok');
await expect(fetchData()).rejects.toMatch('error');

// Vitest timers (thay thế jest.useFakeTimers)
import { vi } from 'vitest';
vi.useFakeTimers();
setTimeout(() => callback(), 1000);
vi.advanceTimersByTime(1000);
