import { createContext, useContext, useState } from "react";

const RouterContext = createContext();

export function AppRouter({ children }) {

  const [page, setPage] = useState("home");
  const [params, setParams] = useState({});

  const navigate = (p, prms = {}) => {
    setPage(p);
    setParams(prms);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <RouterContext.Provider value={{ page, params, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
