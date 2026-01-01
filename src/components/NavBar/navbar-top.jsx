import { useState, useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { signOutUser } from '../../firebase-utils/auth';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faTimes, faShoppingCart, faSignOut } from '@fortawesome/free-solid-svg-icons'

import { UserContext } from '../../contexts/user.context';
import { CartContext } from '../../contexts/cart.context';

import CartItemsDropdown from '../cart-dropdown-items/cart-items-dropdown';




const NavTop = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { currentUser } = useContext(UserContext);
  const { cartCount, isCartOpen, setIsCartOpen } = useContext(CartContext);

  const location = useLocation();
  const { pathname } = location;
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleCartOpen = () => setIsCartOpen(prev => !prev);

  const handleSignOut = () => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    signOutUser();
  };

  useEffect(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
  }, [currentUser, pathname, setIsCartOpen]);
  

  return (
    <div className='Navbar-top relative flex justify-between items-center bg-gray-600 text-white h-8 px-2 '>
      <div className='mr-2'>
        <h3 className="text-[2vw] sm:text-xs">
          Enjoy Free Shipping On Your First Order Above ₦800,000
        </h3> 
      </div>
      <div className='sm:flex text-sm font-semibold space-x-1'>
        <div className='min-w-12'>
          {
            currentUser ? (
              <div className='flex gap-3 items-center'>
                <span className="hidden sm:flex cursor-pointer" onClick={handleSignOut}>
                  Sign Out
                  <FontAwesomeIcon icon={faSignOut} />
                </span>
                <div onClick={toggleCartOpen} className="space-x-2 items-center cursor-pointer">
                  <FontAwesomeIcon icon={faShoppingCart} />
                  {cartCount}
                </div>
                
                {/* harmbuger Button */}
                <button onClick={toggleMenu}  className='sm:hidden cursor-pointer font-semibold'>
                  <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
                </button>

                {/* Cart dropmenu */}
                { isCartOpen && (
                  <CartItemsDropdown />
                )}
              </div>
            ) 
            : 
            (
              <Link to='/login-signup' > Sign In</Link>
            )
          }
        </div>
      </div>
      {/* Dropdown */}
      {
        isMenuOpen && (
          <div className="absolute z-30 top-full left-0 right-0 w-full bg-gray-600 opacity-90 text-white flex flex-col items-center space-y-2 py-4 sm:hidden">
            <div>
              {
                currentUser ? 
                (<span className="cursor-pointer" onClick={handleSignOut}>
                  Sign Out
                </span>) 
                : 
                (<span className="cursor-pointer">
                  Sign In
                </span>)
              }
            </div>
            <div className="cursor-pointer" >Contact Us</div>
          </div>
        )
      }
    </div>
  )
}

export default NavTop