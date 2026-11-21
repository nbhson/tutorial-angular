const count = signal(0);
count();        // Đọc giá trị
count.set(1);   // Set giá trị mới
count.update(c => c + 1);  // Update dựa trên giá trị cũ
