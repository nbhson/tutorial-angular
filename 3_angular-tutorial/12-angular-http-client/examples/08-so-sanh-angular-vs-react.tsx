// React equivalent voi TanStack Query
import { useQuery } from '@tanstack/react-query';

function UserListReact() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(r => r.json()),
  });

  if (isLoading) return <p>Dang tai...</p>;
  if (error) return <p>Loi: {String(error)}</p>;

  return <ul>{data.map((u: any) => <li key={u.id}>{u.name}</li>)}</ul>;
}
