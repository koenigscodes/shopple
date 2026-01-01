import { Routes, Route } from "react-router-dom";
import { useContext } from "react";

import { UserContext } from "./contexts/user.context";

import LandingPage from "./components/landing-page-components/landing-page.component";
import ProductsPage from "./components/ProductsPage/products-page";
import Account from "./components/AccessForm/AccountForms/account.component";
import Hero from "./components/landing-page-components/hero-section.component";
import Navbar from "./components/NavBar/nav-component";
import Spinner from "./components/Spinner";
import Checkout from "./components/checkout/checkout-componet";
import ProtectedRoute from "./components/protected-route/protected-route-component";

function App() {
  const { authLoading } = useContext(UserContext);

  if (authLoading) {
    return <Spinner />
  }
  
  return (
    <Routes>
      { 
        <Route path="/" element={<LandingPage />} >
          <Route 
            index={true} 
            element={<Hero />} 
          />
        </Route>
      }
      <Route path="/login-signup" element={<Account />} >
        <Route 
          index={true}
          element={<Navbar />}
        />
      </Route>
      <Route path="/products" 
        element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        }>
        <Route 
          index={true}
          element={<Navbar />}
        />
      </Route>
      <Route path="/checkout" 
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }>
        <Route 
          index={true}
          element={<Navbar />}
        />
      </Route>
    </Routes>
  )
}

export default App
