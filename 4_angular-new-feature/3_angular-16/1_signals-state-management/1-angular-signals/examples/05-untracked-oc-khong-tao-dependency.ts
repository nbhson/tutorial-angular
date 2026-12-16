counter = signal(5);

derivedCounter = computed(() => {
  return untracked(() => this.counter()) * 10;  // Đọc counter nhưng không tạo dependency
});

derivedCounter(); // 50

counter = signal(10);


// Thao tác	       counter	        derivedCounter
// Khởi tạo	       5	              Chưa tính
// Đọc lần đầu	   5	              50
// counter.set(10)	10	            Cache vẫn là 50
// Đọc lần hai	    10	            50