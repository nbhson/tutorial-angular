import { resource, signal } from '@angular/core';

const userId = signal(1);

const userProfile = resource({
  params: () => ({ userId: userId() }), // ← đúng: params là reactive function
  loader: async ({ params }) => {
    const response = await fetch(`/api/users/${params.userId}`);
    return response.json();
  }
});
