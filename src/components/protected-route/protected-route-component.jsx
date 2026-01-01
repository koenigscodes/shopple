import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../contexts/user.context"; 

import Spinner from "../Spinner";

const ProtectedRoute = ({ children }) => {
  const { currentUser, authLoading } = useContext(UserContext);

  if (authLoading) {
    return <Spinner />
  }

  if (!currentUser) {
    return <Navigate to="/login-signup" replace />;
  }

  return children;
};

export default ProtectedRoute;
