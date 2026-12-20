// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

//! firebase auth importları
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "hi-chat-8fac5.firebaseapp.com",
  projectId: "hi-chat-8fac5",
  storageBucket: "hi-chat-8fac5.firebasestorage.app",
  messagingSenderId: "717679344658",
  appId: "1:717679344658:web:94d1f0990374bae665eccb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//! auth servisinin referansını al
export const auth = getAuth(app);

//! google sağlayıcısnın kurulumu

export const provider = new GoogleAuthProvider();

//! veri tabanı servisinin referansını al
export const db = getFirestore(app);
