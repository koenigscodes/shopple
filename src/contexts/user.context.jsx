import { createContext, useState, useEffect } from "react";

import { onAuthStateChangedListener } from "../firebase-utils/auth";
import { createUserDoc } from "../firebase-utils/firestore";

export const UserContext = createContext({
  currentUser: null, 
  setCurrentUser: () => null,
  authLoading: true,
});

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);


  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener(async (user) => {
      if (user) {
        await createUserDoc(user);
      }
      setCurrentUser(user);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {currentUser, setCurrentUser, authLoading};

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
};