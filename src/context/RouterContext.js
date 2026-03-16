import { createContext, useState, useCallback, useContext } from 'react';

export const RouterCtx = createContext();

export function RouterProvider({ children }) {
  const [page, setPage]     = useState('home');
  const [params, setParams] = useState({});

  const navigate = useCallback((p, prms = {}) => {
    setPage(p);
    setParams(prms);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterCtx.Provider value={{ page, params, navigate }}>
      {children}
    </RouterCtx.Provider>
  );
}

export function useRouter() {
  return useContext(RouterCtx);
}

