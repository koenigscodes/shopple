import { useContext } from "react";

import { UserContext } from "../../contexts/user.context";
import { CartContext } from "../../contexts/cart.context";

import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { name, Price, imageUrl,  } = product;

  const { currentUser } = useContext(UserContext);
  const { addItemToCart } = useContext(CartContext);

  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/login-signup');
  };

  const handleAddToCart = () => addItemToCart(product);
  

  return (
  <div className="Product-card min-w-34 max-w-45 h-55 sm:w-1/5 flex flex-col items-center bg-white shadow-2xl rounded-xl text-center">
    <img 
      className="w-auto h-30" 
      src={imageUrl} 
      alt="{product.name}" 
    />
    <span className="font-semibold">{name}</span>
    {currentUser && <span>₦{Price.toLocaleString()}</span>}
    <span className="mt-2 text-sm min-w-20 max-w-1/2 rounded-full p-1 bg-gray-300 hover:bg-gray-400 cursor-pointer">
      {
        currentUser ? 
        <button onClick={handleAddToCart}>Add to Cart</button> 
        : 
        <button onClick={handleBuyNow}>BUY NOW</button>
      }
    </span>
  </div>
  )
};

export default ProductCard;