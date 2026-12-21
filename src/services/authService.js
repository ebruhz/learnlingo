import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendEmailVerification,
} from "firebase/auth";

import { auth } from "../firebase/firebase";

export async function registerUser(name, email, password) {
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
    );

    await updateProfile(userCredential.user, {
        displayName: name,
    });

    await sendEmailVerification(userCredential.user);

    await signOut(auth);

    return userCredential;
}

export async function loginUser(email, password) {
    const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    if (!userCredential.user.emailVerified) {
        await signOut(auth);

        const error = new Error("Please verify your email address.");
        error.code = "auth/email-not-verified";

        throw error;
    }

    return userCredential;
}

export function logoutUser() {
    return signOut(auth);
}

export function observeAuthState(callback) {
    return onAuthStateChanged(auth, callback);
}