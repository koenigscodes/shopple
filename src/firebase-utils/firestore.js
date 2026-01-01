import { 
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

import { dbase } from "./firebaseConfig";


export const createUserDoc = async (
  userAuth,
  additionalInfo = {},
) => {
  if (!userAuth) return;

  const userDocumentRef = doc(dbase, "users", userAuth.uid);

  const userSnapshot = await getDoc(userDocumentRef);

  if (!userSnapshot.exists()) { 
    const displayName = additionalInfo.displayName || userAuth.displayName;
    const { email } = userAuth;
    const userCreatedAt = new Date();

    try {
      await setDoc( userDocumentRef, {
        displayName,
        email,
        userCreatedAt,
        ...additionalInfo,
      })
    } catch (error) {
      console.log("error creating the userAuth", error.message);
    }
  }

  return userDocumentRef;
};