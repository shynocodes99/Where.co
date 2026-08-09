import {useEffect, useMemo, useState} from 'react';

export function navigate(to: string) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({top: 0, behavior: 'smooth'});
}

export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname + window.location.search);

  useEffect(() => {
    const update = () => setPath(window.location.pathname + window.location.search);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return useMemo(() => ({pathname: window.location.pathname, search: window.location.search, fullPath: path}), [path]);
}
