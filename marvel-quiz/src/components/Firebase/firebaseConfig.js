import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, setDoc } from 'firebase/firestore'

const config = {
  apiKey: "AIzaSyCwvHxpX4Q0iYe092g7mZgBszdI521Dgos",
  authDomain: "marvel-quiz-bc3d0.firebaseapp.com",
  projectId: "marvel-quiz-bc3d0",
  storageBucket: "marvel-quiz-bc3d0.firebasestorage.app",
  messagingSenderId: "853346484055",
  appId: "1:853346484055:web:eb00b69045a8a2c2a70812"
};


const app = initializeApp(config);
export const auth = getAuth(app);

export const firestore = getFirestore();

export const user = uid => doc(firestore, `users/${uid}`);
