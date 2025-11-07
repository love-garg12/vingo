// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBAE_APIKEY,
  authDomain: "vingo-food-delivery-app-d699a.firebaseapp.com",
  projectId: "vingo-food-delivery-app-d699a",
  storageBucket: "vingo-food-delivery-app-d699a.firebasestorage.app",
  messagingSenderId: "1065275556059",
  appId: "1:1065275556059:web:59b96178c7d836f0eb4cfe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
export {app,auth}