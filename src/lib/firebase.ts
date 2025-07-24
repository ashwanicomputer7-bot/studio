// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "ashwani-shop",
  "appId": "1:736618031943:web:ecb510bdd1a08696003a62",
  "storageBucket": "ashwani-shop.firebasestorage.app",
  "apiKey": "AIzaSyC4ZbqR9VgjoKEmrZmTjwKGTImdx3ttDi8",
  "authDomain": "ashwani-shop.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "736618031943"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
