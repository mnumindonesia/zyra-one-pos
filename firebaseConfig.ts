
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Konfigurasi Firebase Project: Zyra One (LIVE PRODUCTION)
const firebaseConfig = {
  apiKey: "AIzaSyARi2zsRIZaUIyfMloUhLQEGAe5MKco-oU",
  authDomain: "zyra-one-cb0c9.firebaseapp.com",
  projectId: "zyra-one-cb0c9",
  storageBucket: "zyra-one-cb0c9.firebasestorage.app",
  messagingSenderId: "519263777256",
  appId: "1:519263777256:web:d17fd99f1804400b35b45d"
};

// Validation: Check if user has updated the config
export const isFirebaseReady = !firebaseConfig.apiKey.includes("GANTI_INI");

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
