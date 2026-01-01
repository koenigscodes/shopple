import { Outlet } from "react-router-dom";

import SignIn from "./sign-in.component.";
import SignUp from "./sign-up.component";

const Account = () => {

  return (
    <>
      <Outlet />
      <div className="relative h-screen bg-[url('/img/Bg-3.webp')] bg-no-repeat bg-center bg-cover overflow-y-hidden">
        <div className="absolute inset-0 flex flex-col sm:flex-row sm:justify-evenly justify-center items-center space-y-8 p-4 w-full h-screen">
          <SignIn />
          <SignUp />
        </div>
      </div>
    </>  
  )
}

export default Account;