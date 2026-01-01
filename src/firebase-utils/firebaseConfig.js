import { initializeApp } from "firebase/app";
import  { 
  getAuth, 
  GoogleAuthProvider 
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPQdbXbqcbkbgAB2ZXhOohkx6UGlljnIM",
  authDomain: "shopple-aebdd.firebaseapp.com",
  projectId: "shopple-aebdd",
  storageBucket: "shopple-aebdd.firebasestorage.app",
  messagingSenderId: "949332145042",
  appId: "1:949332145042:web:7b44030dc7409b3cd7474b",
  measurementId: "G-893NQ0PJ3V"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

export const dbase = getFirestore(app);


