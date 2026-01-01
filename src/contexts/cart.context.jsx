import { createContext, useState } from "react";

const addCartItem = (cartItems, productToAdd) => { 
  const existingItem = cartItems.find((cartItem) =>
  cartItem.id === productToAdd.id);

  if (existingItem) {
    return cartItems.map((cartItem) => 
      cartItem.id === productToAdd.id ? 
      {...cartItem, quantity: cartItem.quantity + 1}
      : cartItem
    )
  }

  return [...cartItems, {...productToAdd, quantity: 1}];
}; 

const removeCartItem = (cartItems, productToRemove) => {
  const existingItem = cartItems.find((cartItem) => 
  cartItem.id === productToRemove.id);

  if (existingItem.quantity === 1) {
    return cartItems.filter((cartItem ) => cartItem.id !== productToRemove.id)
  }

  return cartItems.map((cartItem) => cartItem.id === 
  productToRemove.id ? 
    {...cartItem, quantity: cartItem.quantity - 1}
    : cartItem
  )
};

const clearCartItem = (cartItems, itemToClear) => {
  return cartItems.filter((cartItem) => 
    cartItem.id !== itemToClear.id
  );
}


export const CartContext = createContext({
  isCartOpen: false, 
  setIsCartOpen: () => {},
  cartItems: [], 
  addItemToCart: () => {},
  removeItemFromCart: () => {},
  clearItemFromCart: () => {},
  cartCount: 0,
  cartTotal: 0,
});



export const CartProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const addItemToCart = (productToAdd) => {
    const newCartItems = addCartItem(cartItems, productToAdd);
    setCartItems(newCartItems);
  };

  const removeItemFromCart = (productToRemove) => {
    const newCartItems = removeCartItem(cartItems, productToRemove);
    setCartItems(newCartItems);
  };

  const clearItemFromCart = (itemToClear) => {
    const newCartItems = clearCartItem(cartItems, itemToClear);
    setCartItems(newCartItems);
  };

  const cartCount = cartItems.reduce((count, cartItem) => count + cartItem.quantity, 0);

  const cartTotal = cartItems.reduce((total, cartItem) => total + Number(cartItem.quantity) * Number(cartItem.Price), 0);
  // console.log(cartTotal);
  const value = {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    setCartItems,
    addItemToCart,
    removeItemFromCart,
    clearItemFromCart,
    cartCount,
    cartTotal,
  };
  return <CartContext.Provider value={value}>
    {children}
  </CartContext.Provider>
};