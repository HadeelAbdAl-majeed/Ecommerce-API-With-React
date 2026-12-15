export const selectCartItems = (state) => {
  return state.cart.items;
};

export const selectCartTotalQuantity = (state) => {
  return state.cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );
};

export const selectCartTotalPrice = (state) => {
  return state.cart.items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );
};