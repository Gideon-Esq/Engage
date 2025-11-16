// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBurUs9eejaO8PM0fC9-e1kf-8VLoEVcWk",
  authDomain: "engage-365c1.firebaseapp.com",
  projectId: "engage-365c1",
  storageBucket: "engage-365c1.firebasestorage.app",
  messagingSenderId: "591260836744",
  appId: "1:591260836744:web:4d3424d6034bff4807903d",
  measurementId: "G-HYM7S2240M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
