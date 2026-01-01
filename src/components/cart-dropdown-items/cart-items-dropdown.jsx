import { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../../contexts/cart.context";

import CartItem from "../cart-item/cart-item-component";

const CartItemsDropdown = () => {
  const { cartItems, setIsCartOpen } = useContext(CartContext);

  return (
    <div className="absolute right-2 top-10 min-w-65 max-w-72 z-70  bg-white text-black rounded shadow-lg">
      <div className="max-h-60 overflow-y-auto p-3">
        {
          cartItems.length ? (cartItems.map((item) => (
            <CartItem key={item.id} cartItem={item} />
          ))) : (
            <span>Cart empty</span>
          )
        } 
      </div>
      <div>
        <Link to={"/checkout"} onClick={() => setIsCartOpen(false)} className="block text-center bg-black text-white py-2 rounded">
          Go to Checkout
        </Link>
      </div>
    </div>
  )
}

export default CartItemsDropdown;