// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDPfJO0XkKHlPJS9l_lEvlg4e-lNIGrX-c",
  authDomain: "react-level-2-4c6ec.firebaseapp.com",
  projectId: "react-level-2-4c6ec",
  storageBucket: "react-level-2-4c6ec.appspot.com",
  messagingSenderId: "386378599114",
  appId: "1:386378599114:web:81d8583ededb26282ac233"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
