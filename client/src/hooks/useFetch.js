import { useCallback, useEffect, useRef, useState } from 'react';

// fn() একটা Promise return করবে। reload() দিলে background এ আবার data আনে
// (পুরনো data দেখানো চলতে থাকে, তাই screen ঝিলিক দেয় না)।
export default function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const ticket = useRef(0);

  const run = useCallback(async () => {
    const id = ++ticket.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fn();
      if (id === ticket.current) setState({ data, loading: false, error: null });
    } catch (e) {
      if (id === ticket.current) setState({ data: null, loading: false, error: e.message || 'Something went wrong' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
    return () => {
      ticket.current++;
    };
  }, [run]);

  return { ...state, reload: run };
}
