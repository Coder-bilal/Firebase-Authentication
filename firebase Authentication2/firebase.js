
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup } 
  from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

 const firebaseConfig = {
    apiKey: "AIzaSyC_1nYr05-DjR1RMWTtY5F--ulTiyi15cA",
    authDomain: "blogs-42858.firebaseapp.com",
    projectId: "blogs-42858",
    storageBucket: "blogs-42858.firebasestorage.app",
    messagingSenderId: "756992836754",
    appId: "1:756992836754:web:e46b5a29cd198e84e5124b",
    measurementId: "G-TB2DE6ENBX"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup };
