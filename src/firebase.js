import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your specific configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_ZI85eSdknpI32ic2Ze4krudrgUcCIQw",
  authDomain: "velocity004.firebaseapp.com",
  projectId: "velocity004",
  storageBucket: "velocity004.firebasestorage.app",
  messagingSenderId: "807596864596",
  appId: "1:807596864596:web:bb82134f32b8a7919da9c1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the tools we need
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);