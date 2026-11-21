it('gop 2 gio hang', function () {
  var result = CartService.merge(
    { items: [{ id: 1, qty: 1 }] },
    { items: [{ id: 1, qty: 2 }, { id: 2, qty: 1 }] }
  );
  expect(angular.equals(result.items, [{ id: 1, qty: 3 }, { id: 2, qty: 1 }])).toBe(true);
});
