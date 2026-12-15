
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDHTrIHdB_yzGx3HWAWIKXxRH3arcj_HV8",
  authDomain: "cardgremlins-4182d.firebaseapp.com",
  projectId: "cardgremlins-4182d",
  storageBucket: "cardgremlins-4182d.firebasestorage.app",
  messagingSenderId: "1095616557756",
  appId: "1:1095616557756:web:3c5d2589c6d08eb89c96b9"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;