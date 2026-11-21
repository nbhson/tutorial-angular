// Tham trị
expect(a).toBe(5);             // Object.is
// Tham chiếu
expect(obj).toEqual({ a: 1 }); // deep equal

// Truthiness
expect(x).toBeNull();
expect(x).toBeUndefined();
expect(x).toBeTruthy();
expect(x).toBeFalsy();
expect(x).not.toBeTruthy();

// Số
expect(n).toBeGreaterThan(3);
expect(n).toBeGreaterThanOrEqual(3.5);
expect(x).toBeLessThan(5);

// Chuỗi
expect('Angular v22').toMatch(/v22/);
expect('hello world').toContain('world');

// Array/iterable
expect([1, 2, 3]).toContain(2);

// Exception
expect(() => dangerousFn()).toThrow();
expect(() => parse('bad')).toThrow(InvalidFormatError);
