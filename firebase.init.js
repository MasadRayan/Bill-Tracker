// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoFbPrTPsImR4tfBDm9cBjChHYIFauqjk",
  authDomain: "bill-tracker-61654.firebaseapp.com",
  projectId: "bill-tracker-61654",
  storageBucket: "bill-tracker-61654.firebasestorage.app",
  messagingSenderId: "342178565397",
  appId: "1:342178565397:web:6ed15b567fd5294ee0ed1c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);