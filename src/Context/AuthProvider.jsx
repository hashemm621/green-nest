import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import auth from "../Firebase/Firebase.config";

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [inputLoading, setInputLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      if (currentUser) {
        setUser({ ...currentUser });
      } else {
        setUser(null);
      }
      setInputLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const userSignUp = (email, password) => {
    setInputLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).finally(() =>
      setInputLoading(false)
    );
  };

  const userSignin = (email, password) => {
    setInputLoading(true);
    return signInWithEmailAndPassword(auth, email, password).finally(() =>
      setInputLoading(false)
    );
  };

  const googleSign = () => {
    setInputLoading(true);
    return signInWithPopup(auth, provider).finally(() =>
      setInputLoading(false)
    );
  };

  const userSignOut = () => {
    setInputLoading(true);
    return signOut(auth).finally(() => setInputLoading(false));
  };

  const resetPassword = email => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateProfile = async updates => {
    if (!auth.currentUser) return;
    await firebaseUpdateProfile(auth.currentUser, updates);
    setUser({ ...auth.currentUser });
  };

  const authInfo = {
    user,
    setUser,
    userSignUp,
    userSignin,
    googleSign,
    resetPassword,
    inputLoading,
    userSignOut,
    updateProfile,
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
