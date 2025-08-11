import { createContext, useContext, useReducer, useEffect } from "react";
import AppRedStat, { initialState as defaultState } from "./AppRedStat";

const GlobalContext = createContext();

const GlobalProvider = ({ children }) => {
  const savedBasket = JSON.parse(localStorage.getItem("basket")) || [];

  const initialState = {
    ...defaultState,
    basket: savedBasket,
  };

  // ✅ هنا أضفنا dispatch
  const [state, dispatch] = useReducer(AppRedStat, initialState);

  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(state.basket));
  }, [state.basket]);

  return (
    <GlobalContext.Provider
      value={{
        basket: state.basket,
        user: state.user,
        allProducts: state.allProducts, // ✅ لو أضفتها في AppRedStat
        dispatch, // ✅ هنا dispatch بقت متاحة
      }}>
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;

// ✅ Hook للاستخدام في أي مكان في التطبيق
export const useAuth = () => useContext(GlobalContext);
