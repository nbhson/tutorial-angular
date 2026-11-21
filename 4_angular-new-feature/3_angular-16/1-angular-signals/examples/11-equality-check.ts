// Object signal - === luôn khác vì khác reference dù data giống nhau
object = signal({ id: 1, title: "Angular" });

// Click Update nhiều lần → computed/effect chạy lại mỗi lần (wasteful!)
this.object.set({ id: 1, title: "Angular" });  // Same data nhưng khác reference!

// Giải pháp - custom equality function
object = signal(
  { id: 1, title: "Angular" },
  {
    equal: (a, b) => a.id === b.id && a.title === b.title,
  }
);
