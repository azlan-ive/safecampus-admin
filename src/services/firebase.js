import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBZRIXZUgNr4wayUusKcelK9r08nAKz7k8",
    authDomain: "safe-campus-7377b.firebaseapp.com",
    databaseURL: "https://safe-campus-7377b-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "safe-campus-7377b",
    storageBucket: "safe-campus-7377b.firebasestorage.app",
    messagingSenderId: "907522763183",
    appId: "1:907522763183:web:0d5e121d1e8548b569a75a",
    measurementId: "G-R36S1KWJQD"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();
