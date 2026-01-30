// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { collection, getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBO3AIDYFClj2MAtCgEd5-JWi9yaJQGrdg",
  authDomain: "the-muse-8838e.firebaseapp.com",
  projectId: "the-muse-8838e",
  storageBucket: "the-muse-8838e.firebasestorage.app",
  messagingSenderId: "480495237793",
  appId: "1:480495237793:web:45790588e0e8b0b8304ee0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export const museCollection = collection(db, "muses")