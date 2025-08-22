// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBU6pG329Xo-w_vb0oj7KUzH7fNrfddJoo",
  authDomain: "module-49-db193.firebaseapp.com",
  projectId: "module-49-db193",
  storageBucket: "module-49-db193.firebasestorage.app",
  messagingSenderId: "867393629265",
  appId: "1:867393629265:web:290c7cb048624810839c70"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const authss=getAuth(app);
export default authss;