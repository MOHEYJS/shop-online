export const getBasketTotal = (basket) => {
  return basket.reduce((total, item) => total + item.price, 0);
};

export const initialState = {
  basket: [],
  user: null,
};

const AppRedStat = (state = initialState, action) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.user,
      };

    case "ADD_TO_BASKET":
      const itemWithKey = { ...action.item, uniqueKey: Date.now() };
      const updatedBasketAdd = [...state.basket, itemWithKey];
      localStorage.setItem("basket", JSON.stringify(updatedBasketAdd));
      return {
        ...state,
        basket: updatedBasketAdd,
      };

    case "EMPTY_BASKET":
      localStorage.setItem("basket", JSON.stringify([]));
      return {
        ...state,
        basket: [],
      };

    case "REMOVE_FROM_BASKET":
      const index = state.basket.findIndex((item) => item.id === action.id);

      if (index >= 0) {
        const newBasket = [...state.basket];
        newBasket.splice(index, 1);
        localStorage.setItem("basket", JSON.stringify(newBasket)); // ✅ تحديث LocalStorage
        return {
          ...state,
          basket: newBasket,
        };
      } else {
        console.warn(`Can't remove product with id: ${action.id}`);
        return state;
      }
  }
};

export default AppRedStat;
