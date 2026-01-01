import { Outlet } from "react-router-dom";

import Navbar from "../NavBar/nav-component";
import Hero from "./hero-section.component";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default LandingPage;