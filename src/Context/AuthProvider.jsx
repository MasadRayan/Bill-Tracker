import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase.init';

const googleProvider = new GoogleAuthProvider();


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createWithEmail = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleSignIn = () => {
        return signInWithPopup(auth, googleProvider);
    }

    const removeUser = () => {
        return signOut(auth);
    }

    const authData = {
        user,
        setUser,
        createWithEmail,
        signInUser,
        loading,
        setLoading,
        googleSignIn,
        removeUser

    }
    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;