user = httpResource<User>(() => ({
  url: `/api/users/${this.userId()}`,
  parse: (raw) => (raw as { data: User }).data, // ← thay cho map()
}));

// Derived display values vẫn có thể dùng computed():
userName = computed(() => this.user.value()?.name.toUpperCase() ?? 'Unknown');
