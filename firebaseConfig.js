// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBDStb5U8rrFbZJVuSS-DftCWk4OL2gR5Q",
    authDomain: "gooder-reads.firebaseapp.com",
    projectId: "gooder-reads",
    storageBucket: "gooder-reads.firebasestorage.app",
    messagingSenderId: "377352872317",
    appId: "1:377352872317:web:7a16d1accc94b553b8ac14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);