// reset về giá trị mặc định khi list đổi — không cần effect tự viết
sortKey = linkedSignal<string[], string>({
  source: this.columns,
  computation: (cols, previous) =>
    cols.includes(previous?.[0] ?? '') ? previous![0] : cols[0],
});
