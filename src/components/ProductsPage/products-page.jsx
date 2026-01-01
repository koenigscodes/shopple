import { Outlet } from "react-router-dom";

import Hero from "../landing-page-components/hero-section.component";
import ProductCard from "../ProductCard/product-card.component";

const ProductsPage = () => {

  return (
    <>
      <Outlet />
      <div>
        <Hero />
        
      </div>

    </>
  )
};

export default ProductsPage;