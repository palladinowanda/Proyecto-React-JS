// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJiChqeskqA0e6PV5ZpCffXuXRgvECVeE",
  authDomain: "talentotech-reactjs-6c2ae.firebaseapp.com",
  projectId: "talentotech-reactjs-6c2ae",
  storageBucket: "talentotech-reactjs-6c2ae.firebasestorage.app",
  messagingSenderId: "555350573392",
  appId: "1:555350573392:web:e3006d51eb4bba5fc86c55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export { db, auth };