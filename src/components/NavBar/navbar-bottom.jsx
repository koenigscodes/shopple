import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAddressBook } from '@fortawesome/free-solid-svg-icons'

import { Link } from 'react-router-dom';

import Logo from '../logo/logo-component';

const NavBottom = () => {

  return (
    <div className="Navbar-bottom flex justify-between items-center w-full h-12 bg-white border-b border-gray-400 text-black px-2">
      <Logo className={"h-14 w-auto min-w-20"} />
      <div className="flex text-xs space-x-3.5 justify-center items-center font-bold">
        <Link className="hidden sm:flex text-s justify-center items-center min-w-20">
          <FontAwesomeIcon icon={faAddressBook} />
          Contact Us
        </Link>
      </div>
    </div>
  )
}

export default NavBottom