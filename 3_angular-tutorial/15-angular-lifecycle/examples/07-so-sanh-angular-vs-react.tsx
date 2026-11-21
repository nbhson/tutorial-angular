// React equivalent: load khi mount + cleanup interval
import { useEffect, useState } from 'react';

function Poller() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const id = setInterval(async () => {
      const res = await fetch('/api/time').then(r => r.json());
      setTime(res.time);
    }, 5000);

    // Cleanup = ngOnDestroy
    return () => clearInterval(id);
  }, []); // [] = chi chay 1 lan khi mount

  return <p>Server time: {time}</p>;
}
