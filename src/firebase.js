import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBnMp0X2SiOSE1wnsT3lom6n6I74_xHhMA",
  authDomain: "journeytalesblog.firebaseapp.com",
  projectId: "journeytalesblog",
  storageBucket: "journeytalesblog.firebasestorage.app",
  messagingSenderId: "449530051390",
  appId: "1:449530051390:web:d5b2d79f895580b7b30a6f",
  measurementId: "G-86DCZ39PFV"
};


const app = initializeApp(firebaseConfig);


const db = getFirestore(app); 

const auth = getAuth(app)

export { db ,auth};