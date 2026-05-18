// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAZvMSe86UoGQLlJe41EP_8raP_c4hQ84",
  authDomain: "ar-interior-design-72bb7.firebaseapp.com",
  projectId: "ar-interior-design-72bb7",
  storageBucket: "ar-interior-design-72bb7.firebasestorage.app",
  messagingSenderId: "964825277261",
  appId: "1:964825277261:web:ae66f5843ef101e8ec0d04"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);