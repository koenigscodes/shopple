import { useContext } from "react";

import { UserContext } from "../../contexts/user.context";

import ProductCard from "../ProductCard/product-card.component";

const FeaturedProducts = ({ Products }) => {
  const { currentUser } = useContext(UserContext);
  return (
    <>
      <div className="flex flex-row justify-center mt-12 text-2xl font-bold">
        { currentUser ? 
        ("Available Products")
        :
        ("Featured Products")
        }

      </div>
      <div className="product-container flex flex-wrap justify-center space-x-3 space-y-6 mt-5 p-5 bg-gray-100">
        {
          currentUser ? 
          (Products.map((product) => (
          <ProductCard key={product.id} product={product} />
          ))) 
          : 
          (Products.filter(product => product.featured).map((product) => (
          <ProductCard key={product.id} product={product} />
          )))
        }
      </div>
    </>
  )
}

export default FeaturedProducts;