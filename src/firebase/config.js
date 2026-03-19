import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyA2mc3Vlc7qco8NAwx-g54QLAEIGjXCUyA",
  authDomain: "movies-list-e8751.firebaseapp.com",
  projectId: "movies-list-e8751",
  storageBucket: "movies-list-e8751.firebasestorage.app",
  messagingSenderId: "875467777427",
  appId: "1:875467777427:web:f84b93af6c480a62043466"
};
const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)