import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth/web-extension";
import { auth } from "../../fribase/Firebase.init";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { useEffect } from "react";

const googleprovider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setloding] = useState(true);

  // register user
  const registarUser = (email, password) => {
    setloding(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // login user
  const singUser = (email, password) => {
    setloding(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  // poupap
  const signgoogle = () => {
    setloding(true);
    return signInWithPopup(auth, googleprovider);
  };

  // logOut
  const logOut = () => {
    setloding(true);
    return signOut(auth);
  };

  // update profile user
   const updateUserprofile =(profile)=>{
    return updateProfile(auth.currentUser, profile)
   }

  //   observe user state
useEffect(() => {
  const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setloding(false);
  });

  // cleanup function
  return () => unSubscribe();

}, []);


  const authinfo = {
    user,
    loading,
    registarUser,
    singUser,
    signgoogle,
    logOut,
    updateUserprofile,
  };

  return (
    <AuthContext.Provider value={authinfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
