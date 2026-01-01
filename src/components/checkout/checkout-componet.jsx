import { useContext } from "react";
import { CartContext } from "../../contexts/cart.context"; 
import { Outlet } from "react-router-dom";

const Checkout = () => {
  const {
    cartItems,
    addItemToCart,
    removeItemFromCart,
    clearItemFromCart,
    cartTotal,
  } = useContext(CartContext);

  return (
    <>
      <Outlet />
      <div className="checkout-container max-w-4xl mx-auto p-4 sm:p-6">
        <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-2 font-semibold border-b pb-2">
              <span>Product</span>
              <span>Description</span>
              <span>Quantity</span>
              <span>Price</span>
              <span>Remove</span>
            </div>

            {/* Items */}
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto_auto_auto] gap-2 items-center py-4 border-b"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-20 h-20 object-cover"
                  loading="lazy"
                />

                <span>{item.name}</span>

                {/* Quantity controls */}
                <div className="flex items-center gap-3">
                  <button
                    disabled={item.quantity === 1}
                    onClick={() => removeItemFromCart(item)}
                    className="px-2 border cursor-pointer"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => addItemToCart(item)}
                    className="px-2 border cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <span>₦{item.Price.toLocaleString()}</span>

                {/* Remove */}
                <button
                  onClick={() => clearItemFromCart(item)}
                  className="text-red-500 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            ))}

            {/* Total */}
            <div className="flex justify-end mt-6 text-xl font-semibold">
              Total: ₦{cartTotal.toLocaleString()}
            </div>
          </>
        )}
      </div>
    </>
  );
    

};

export default Checkout;
