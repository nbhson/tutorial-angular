list = signal(["Hello", "World"]);
object = signal({ id: 1, title: "Angular" });

// ❌ SAI - mutate trực tiếp qua dấu [] (không trigger signal update)
this.list().push("Again");
this.object().title = "New Title";

// ✅ ĐÚNG - luôn dùng set() hoặc update()
this.list.update(prev => [...prev, "Again"]);
this.object.update(prev => ({ ...prev, title: "New Title" }));
