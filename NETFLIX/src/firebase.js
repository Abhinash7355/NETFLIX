import { initializeApp } from "firebase/app";
import { signOut, getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { addDoc, getFirestore, collection } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
    apiKey: "AIzaSyB8QKUDhgLN9kT1vIf0e3XMxnCu1p2Xf9w",
    authDomain: "netflix-b65de.firebaseapp.com",
    projectId: "netflix-b65de",
    storageBucket: "netflix-b65de.firebasestorage.app",
    messagingSenderId: "896542690187",
    appId: "1:896542690187:web:556874678c6bd7564d7d8e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;

        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });

    } catch (error) {
        console.error(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
};

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.error(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const logout = () => {
    signOut(auth);
};

export { app, auth, db, signup, login, logout };