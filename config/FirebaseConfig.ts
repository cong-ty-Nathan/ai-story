// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: "ai-story-fcfd1.firebaseapp.com",
    projectId: "ai-story-fcfd1",
    storageBucket: "ai-story-fcfd1.firebasestorage.app",
    messagingSenderId: "356629881763",
    appId: "1:356629881763:web:62081f8d318e2b667e7016",
    measurementId: "G-5NRLGHT39F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
