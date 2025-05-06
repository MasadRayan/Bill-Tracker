import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.init';

const googleProvider = new GoogleAuthProvider();


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [balance, setBalance] = useState(10000);
    const [paid, setPaid] = useState([]);
    
    console.log(paid);
    // console.log(balance);
    // console.log(user);
    const createWithEmail = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleSignIn = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    const removeUser = () => {
        return signOut(auth);
    }

    const updateuser = (userDetails) => {
        return updateProfile(auth.currentUser, userDetails);
    }

    const forgetPass = (email) => {
        return sendPasswordResetEmail(auth, email);
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        })
        return () => {
            unSubscribe()
        }
    }, [])

    const authData = {
        user,
        setUser,
        createWithEmail,
        signInUser,
        loading,
        setLoading,
        googleSignIn,
        removeUser,
        updateuser,
        forgetPass,
        balance,
        setBalance,
        paid,
        setPaid

    }
    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;