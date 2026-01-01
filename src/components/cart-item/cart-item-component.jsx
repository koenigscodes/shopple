
const CartItem = ({cartItem}) => {
  const { name, imageUrl, Price, quantity } = cartItem;
  return (
    <div className="w-full flex mb-3 shadow-xl">
      <img 
        className="w-16 h-16 object-cover rounded" 
        src={imageUrl} 
        alt={`${name}`}
        loading="lazy" 
      />
      <div className="flex flex-col items-start justify-center px-2 py-4">
        <span>
          {name}
        </span>
        <span>
          {quantity} x ₦{Price.toLocaleString()}
        </span>
      </div>
    </div>
  )
}

export default CartItem;